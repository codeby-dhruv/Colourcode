export const VIP_TIERS = [
  { level: 1, name: 'Bronze', minDeposit: 0, benefits: ['Basic support', 'Daily bonus ₹10'] },
  { level: 2, name: 'Silver', minDeposit: 5000, benefits: ['Priority support', 'Daily bonus ₹25', '0.5% cashback'] },
  { level: 3, name: 'Gold', minDeposit: 25000, benefits: ['VIP support', 'Daily bonus ₹50', '1% cashback', 'Exclusive events'] },
  { level: 4, name: 'Platinum', minDeposit: 100000, benefits: ['Dedicated manager', 'Daily bonus ₹100', '2% cashback', 'Premium rewards'] },
  { level: 5, name: 'Diamond', minDeposit: 500000, benefits: ['Personal concierge', 'Daily bonus ₹250', '3% cashback', 'All premium perks'] },
] as const;
