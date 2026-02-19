
// Service Export PDF
// ใช้ library pdfkit หรือ reportlab ใน production
import { Injectable } from '@nestjs/common';

@Injectable()
export class PdfService {

  async exportReport(data){
    // TODO: สร้างไฟล์ PDF จากรายการแจ้งซ่อม
    return "report.pdf";
  }
}
