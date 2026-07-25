export default async function handler(req, res) {
  // جلب المفتاح السري والمعرف من متغيرات البيئة الآمنة في فيرسيل
  const apiKey = process.env.JSONBIN_API_KEY;
  const binId = process.env.JSONBIN_BIN_ID;

  try {
    const response = await fetch(`https://jsonbin.io{binId}/latest`, {
      headers: {
        'X-Master-Key': apiKey
      }
    });
    const data = await response.json();
    
    // إرجاع البيانات للمتصفح بأمان
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "فشل جلب البيانات" });
  }
}
