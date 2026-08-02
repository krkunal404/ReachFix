export const contacts = [
  { name: "Rahul", phone: "+919876543210", event: "Python Workshop", city: "Delhi", status: "Valid", reason: "-" },
  { name: "Priya", phone: "+919812345678", event: "AI Workshop", city: "Mumbai", status: "Valid", reason: "-" },
  { name: "John", phone: "+919999", event: "Web Development", city: "Kolkata", status: "Invalid", reason: "invalid_phone" },
  { name: "Riya", phone: "-", event: "Data Science", city: "Bangalore", status: "Invalid", reason: "missing_phone" },
  { name: "Arjun", phone: "+919876543211", event: "Python Workshop", city: "Delhi", status: "Duplicate", reason: "duplicate_phone" },
];

export const contactSummary = {
  total: 50,
  valid: 44,
  invalid: 4,
  duplicates: 2,
};

export const previewMessage = {
  contact: "Rahul (+919876543210)",
  text: "Hi Rahul,\n\nReminder: Python Workshop starts tomorrow in Delhi.\n\nSee you there!\n- ReachFix Team",
  time: "11:30 AM",
  readyToSend: 44,
  excluded: 6,
};

export const campaignSummary = {
  total: 50,
  readyToSend: 44,
  invalid: 4,
  duplicates: 2,
};

export const results = [
  { name: "Rahul", phone: "+919876543210", event: "Python Workshop", status: "Sent", reason: "-", time: "11:31 AM" },
  { name: "Priya", phone: "+919812345678", event: "AI Workshop", status: "Sent", reason: "-", time: "11:31 AM" },
  { name: "John", phone: "+919999", event: "Web Development", status: "Failed", reason: "simulated_api_error", time: "11:32 AM" },
  { name: "Riya", phone: "-", event: "Data Science", status: "Invalid", reason: "missing_phone", time: "-" },
  { name: "Arjun", phone: "+919876543211", event: "Python Workshop", status: "Duplicate", reason: "duplicate_phone", time: "-" },
];

export const resultSummary = {
  sent: 42,
  failed: 2,
  invalid: 4,
  duplicates: 2,
  successRate: 95.45,
  processed: 48,
  total: 50,
};
