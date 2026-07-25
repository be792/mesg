export default async function handler(req, res) {
  // التأكد من أن الزائر يحاول إرسال بيانات وليس مجرد قراءة
  if (req.method !== 'POST') {
    return res.status(405).json({ error: "الطريقة غير مسموح بها" });
  }

  const apiKey = process.env.JSONBIN_API_KEY;
  const binId = process.env.JSONBIN_BIN_ID;
  const newData = req.body; // البيانات الجديدة القادمة من موقعك

  try {
    const response = await fetch(`https://jsonbin.io{binId}`, {
      method: 'PUT', // نظام JSONBin يستخدم PUT لتحديث البيانات بالكامل
      headers: {
        'Content-Type': 'application/json',
        'X-Master-Key': apiKey
      },
      body: JSON.stringify(newData)
    });

    const result = await response.json();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "فشل إرسال وتحديث البيانات" });
  }
}
