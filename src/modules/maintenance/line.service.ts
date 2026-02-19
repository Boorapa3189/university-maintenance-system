
// ส่งแจ้งเตือน LINE Notify
import axios from 'axios';

export async function sendLine(message){
  await axios.post(
    "https://notify-api.line.me/api/notify",
    `message=${message}`,
    {
      headers:{
        Authorization:"Bearer YOUR_LINE_TOKEN"
      }
    }
  );
}
