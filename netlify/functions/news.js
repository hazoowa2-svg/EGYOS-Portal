exports.handler = async (event, context) => {
  // بيانات تجريبية (هنغيرها لاحقاً لما نربط API حقيقي)
  const newsData = [
    {
      title: "خبر تجريبي: التحديث التلقائي شغال!",
      description: "ده خبر بيتبعت من سيرفر Netlify عشان نتأكد إن النظام شغال.",
      url: "#",
      image: "",
      publishedAt: new Date().toISOString(),
      source: { name: "EGYOS Server" }
    }
  ];

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify(newsData)
  };
};
