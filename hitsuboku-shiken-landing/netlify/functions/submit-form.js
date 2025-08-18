const { GoogleSpreadsheet } = require('google-spreadsheet');

// 你的 Google Sheets 文件 ID
const SPREADSHEET_ID = '1Hmxh5NgASYXLlj0Top2zNPlfwFBX40kNTSUfGz_a-xI';
const SHEET_INDEX = 0; // 使用第一個工作表

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method Not Allowed' })
    };
  }

  try {
    const data = JSON.parse(event.body);
    
    // 初始化 Google Sheets 文件
    const doc = new GoogleSpreadsheet(SPREADSHEET_ID);
    
    // 使用服務帳戶驗證
    await doc.useServiceAccountAuth({
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    });
    
    // 載入文件資訊
    await doc.loadInfo();
    
    // 取得工作表
    const sheet = doc.sheetsByIndex[SHEET_INDEX];
    
    // 新增一行資料
    await sheet.addRow({
      '時間戳記': data.timestamp,
      '稱呼': data.name,
      'Email': data.email,
      '其他聯絡方式': data.contact,
      '需求服務': data.services,
      '預算範圍': data.budget,
      '其他備註': data.notes
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: '成功提交表單' })
    };
  } catch (error) {
    console.error('處理表單提交時發生錯誤:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: '提交表單時發生錯誤' })
    };
  }
};
