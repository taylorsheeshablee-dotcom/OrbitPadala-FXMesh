#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, token::Client as TokenClient, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Remittance {
    pub sender: Address,
    pub recipient: Address,
    pub asset: Address,
    pub source_amount: i128,
    pub payout_amount: i128,
    pub corridor_hash: BytesN<32>,
    pub quote_hash: BytesN<32>,
    pub expires_ledger: u32,
    pub status: u32,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Remittance(BytesN<32>),
    Compliance(BytesN<32>),
    Nullifier(BytesN<32>),
}

#[contractevent(topics = ["locked"])]
pub struct RemittanceLocked {
    pub remittance_id: BytesN<32>,
    pub sender: Address,
    pub source_amount: i128,
}

#[contractevent(topics = ["settled"])]
pub struct RemittanceSettled {
    pub remittance_id: BytesN<32>,
    pub recipient: Address,
    pub payout_amount: i128,
}

#[contract]
pub struct RemittancePoolManager;

#[contractimpl]
impl RemittancePoolManager {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn lock_remittance(env: Env, sender: Address, remittance_id: BytesN<32>, recipient: Address, asset: Address, source_amount: i128, payout_amount: i128, corridor_hash: BytesN<32>, quote_hash: BytesN<32>, ttl_ledgers: u32) -> Remittance {
        sender.require_auth();
        if source_amount <= 0 || payout_amount <= 0 {
            panic!("invalid amount")
        }
        let token = TokenClient::new(&env, &asset);
        token.transfer(&sender, &env.current_contract_address(), &source_amount);
        let remittance = Remittance {
            sender: sender.clone(),
            recipient,
            asset,
            source_amount,
            payout_amount,
            corridor_hash,
            quote_hash,
            expires_ledger: env.ledger().sequence() + ttl_ledgers,
            status: 1,
        };
        env.storage().persistent().set(&DataKey::Remittance(remittance_id.clone()), &remittance);
        RemittanceLocked { remittance_id, sender, source_amount }.publish(&env);
        remittance
    }

    pub fn settle_payout(env: Env, operator: Address, remittance_id: BytesN<32>) -> Remittance {
        operator.require_auth();
        let mut remittance: Remittance = env.storage().persistent().get(&DataKey::Remittance(remittance_id.clone())).unwrap();
        if remittance.status != 1 || env.ledger().sequence() > remittance.expires_ledger {
            panic!("not settleable")
        }
        let token = TokenClient::new(&env, &remittance.asset);
        token.transfer(&env.current_contract_address(), &remittance.recipient, &remittance.payout_amount);
        remittance.status = 2;
        env.storage().persistent().set(&DataKey::Remittance(remittance_id.clone()), &remittance);
        RemittanceSettled { remittance_id, recipient: remittance.recipient.clone(), payout_amount: remittance.payout_amount }.publish(&env);
        remittance
    }

    pub fn flag_compliance(env: Env, reviewer: Address, remittance_id: BytesN<32>, reason_hash: BytesN<32>) {
        reviewer.require_auth();
        env.storage().persistent().set(&DataKey::Compliance(remittance_id), &reason_hash);
    }

    pub fn get_remittance(env: Env, remittance_id: BytesN<32>) -> Option<Remittance> {
        env.storage().persistent().get(&DataKey::Remittance(remittance_id))
    }

    pub fn quote_label(env: Env) -> String {
        String::from_str(&env, "orbitpadala-fxmesh")
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn label_is_available_for_interface_checks() {
        let env = Env::default();
        let admin = Address::generate(&env);
        let contract_id = env.register(RemittancePoolManager, (&admin,));
        let client = RemittancePoolManagerClient::new(&env, &contract_id);
        assert_eq!(client.quote_label(), String::from_str(&env, "orbitpadala-fxmesh"));
    }
}
