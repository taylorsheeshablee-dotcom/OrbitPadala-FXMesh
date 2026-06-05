export type CorridorQuoteInput = {
  sourceAmount: number;
  fxRate: number;
  platformFeeBps: number;
  partnerFee: number;
};

export function quoteCorridor(input: CorridorQuoteInput) {
  const grossPayout = input.sourceAmount * input.fxRate;
  const platformFee = (grossPayout * input.platformFeeBps) / 10000;
  const netPayout = grossPayout - platformFee - input.partnerFee;

  return {
    grossPayout: Number(grossPayout.toFixed(2)),
    platformFee: Number(platformFee.toFixed(2)),
    partnerFee: Number(input.partnerFee.toFixed(2)),
    netPayout: Number(netPayout.toFixed(2)),
    contractMethod: "lock_remittance",
    quoteExpiresInLedgers: 24,
  };
}
