// India Post Pan-India Delivery Estimator based on 6-digit Indian Pincodes

const ZONE_NAMES = {
  '1': 'Northern Zone (Delhi, Haryana, Punjab, HP, J&K)',
  '2': 'North-Central Zone (UP, Uttarakhand)',
  '3': 'Western Zone (Rajasthan, Gujarat)',
  '4': 'Central-West Zone (Maharashtra, MP, Goa, Chhattisgarh)',
  '5': 'South-Central Zone (Telangana, Andhra Pradesh, Karnataka)',
  '6': 'Southern Zone (Tamil Nadu, Kerala, Puducherry)',
  '7': 'Eastern Zone (West Bengal, Odisha, North-East)',
  '8': 'East-Central Zone (Bihar, Jharkhand)',
};

export function isValidIndianPincode(pin) {
  return /^[1-8][0-9]{5}$/.test(String(pin || '').trim());
}

export function calculateIndiaPostDelivery(originPincode, destPincode, weightKg = 1) {
  const orig = String(originPincode || '466114').trim();
  const dest = String(destPincode || '').trim();

  if (!isValidIndianPincode(dest)) {
    return { valid: false, error: 'Enter a valid 6-digit Indian pincode (e.g., 462001, 110001, 600001).' };
  }

  const extraWeightKg = Math.max(0, Math.ceil(Number(weightKg) || 1) - 1);
  const weightSurcharge = extraWeightKg * 25;

  let tier = 'Pan-India Speed Post';
  let baseFee = 120;
  let estimatedDays = '5–7 business days';

  if (orig === dest || orig.slice(0, 3) === dest.slice(0, 3)) {
    tier = 'Local India Post / Campus Courier';
    baseFee = 40;
    estimatedDays = '1–2 business days';
  } else if (orig.slice(0, 2) === dest.slice(0, 2)) {
    tier = 'Intra-Circle India Post Speed Post';
    baseFee = 65;
    estimatedDays = '2–3 business days';
  } else if (orig[0] === dest[0]) {
    tier = 'Regional India Post Speed Post';
    baseFee = 90;
    estimatedDays = '3–5 business days';
  } else {
    tier = 'Pan-India Speed Post (National)';
    baseFee = 125;
    estimatedDays = '5–7 business days';
  }

  return {
    valid: true,
    originPincode: orig,
    destPincode: dest,
    tier,
    fee: baseFee + weightSurcharge,
    estimatedDays,
    destZone: ZONE_NAMES[dest[0]] || 'India Post National Network',
  };
}
