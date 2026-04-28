import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, Download, MapPin, Printer, FileText } from "lucide-react";

interface ExamEntry {
  date: string;
  day: string;
  subject: string;
  time: string;
  duration: string;
  room: string;
}

const examData: ExamEntry[] = [
  {
    date: "May 15, 2026",
    day: "Friday",
    subject: "Mathematics",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall A",
  },
  {
    date: "May 18, 2026",
    day: "Monday",
    subject: "Physics",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall A",
  },
  {
    date: "May 20, 2026",
    day: "Wednesday",
    subject: "Chemistry",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall B",
  },
  {
    date: "May 22, 2026",
    day: "Friday",
    subject: "English",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall A",
  },
  {
    date: "May 25, 2026",
    day: "Monday",
    subject: "Biology",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall B",
  },
  {
    date: "May 27, 2026",
    day: "Wednesday",
    subject: "Pakistan Studies",
    time: "09:00 AM - 11:00 AM",
    duration: "2 Hours",
    room: "Room 101",
  },
  {
    date: "May 29, 2026",
    day: "Friday",
    subject: "Urdu",
    time: "09:00 AM - 12:00 PM",
    duration: "3 Hours",
    room: "Examination Hall A",
  },
];

const getSubjectStyles = (subject: string) => {
  const s = subject.toLowerCase();
  if (s.includes("math")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (s.includes("physics")) return "bg-orange-50 text-orange-700 border-orange-200";
  if (s.includes("chem")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (s.includes("english")) return "bg-sky-50 text-sky-700 border-sky-200";
  if (s.includes("bio")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (s.includes("pakistan")) return "bg-green-50 text-green-700 border-green-200";
  if (s.includes("urdu")) return "bg-purple-50 text-purple-700 border-purple-200";
  return "bg-slate-50 text-slate-700 border-slate-200";
};

export default function DateSheet() {
  const handlePrint = () => {
    const dateSheetTable = document.querySelector(".overflow-x-auto table");

    if (!dateSheetTable) {
      alert("Date sheet not found. Please try again.");
      return;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print the date sheet.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Date Sheet</title>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              margin: 0;
              padding: 20px;
              color: #1f2937;
              background: #ffffff;
            }
            .header {
              text-align: center;
              margin-bottom: 24px;
              padding: 20px;
              border-radius: 12px;
              background: linear-gradient(135deg, #3b82f6, #6366f1);
              color: #ffffff;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .header p {
              margin: 8px 0 0;
              opacity: 0.95;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 14px;
            }
            th {
              background: #f1f5f9;
              border-bottom: 1px solid #cbd5e1;
              text-align: left;
              padding: 12px;
            }
            td {
              border-bottom: 1px solid #e2e8f0;
              padding: 12px;
              vertical-align: top;
            }
            .footer {
              margin-top: 20px;
              font-size: 12px;
              color: #64748b;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Date Sheet</h1>
            <p>Upcoming annual paper schedule (Session 2025-26)</p>
          </div>
          ${dateSheetTable.outerHTML}
          <div class="footer">Generated on ${new Date().toLocaleDateString()}</div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.onload = function () {
      setTimeout(() => {
        printWindow.print();
        setTimeout(() => printWindow.close(), 500);
      }, 300);
    };
  };

  const handleDownload = () => {
    const dateSheetTable = document.querySelector(".overflow-x-auto table");

    if (!dateSheetTable) {
      alert("Date sheet not found. Please try again.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Date Sheet</title>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              margin: 0;
              padding: 20px;
              color: #1f2937;
              background: #ffffff;
            }
            .header {
              text-align: center;
              margin-bottom: 24px;
              padding: 20px;
              border-radius: 12px;
              background: linear-gradient(135deg, #3b82f6, #6366f1);
              color: #ffffff;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .header p {
              margin: 8px 0 0;
              opacity: 0.95;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 14px;
            }
            th {
              background: #f1f5f9;
              border-bottom: 1px solid #cbd5e1;
              text-align: left;
              padding: 12px;
            }
            td {
              border-bottom: 1px solid #e2e8f0;
              padding: 12px;
              vertical-align: top;
            }
            .footer {
              margin-top: 20px;
              font-size: 12px;
              color: #64748b;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Date Sheet</h1>
            <p>Upcoming annual paper schedule (Session 2025-26)</p>
          </div>
          ${dateSheetTable.outerHTML}
          <div class="footer">Generated on ${new Date().toLocaleDateString()}</div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "class-10-date-sheet.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Date Sheet
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Upcoming annual paper schedule for students (Session 2025-26)
          </p>
          <div className="flex flex-wrap gap-2 mt-2 text-xs sm:text-sm">
            <Badge variant="outline" className="w-fit">
              <CalendarIcon className="h-3 w-3 mr-1" />
              Start Date: May 15, 2026
            </Badge>
            <Badge variant="secondary" className="w-fit">
              Exam Time: 09:00 AM
            </Badge>
            <Badge variant="outline" className="w-fit">
              <Clock className="h-3 w-3 mr-1" />
              Reporting Time: 08:30 AM
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 backdrop-blur-sm border shadow-card overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border-b">
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <FileText className="h-5 w-5 text-blue-600" />
            <span className="text-lg sm:text-xl">Date Sheet Schedule</span>
          </CardTitle>
          <CardDescription className="text-blue-700/80 text-sm sm:text-base">
            Same subjects as timetable, arranged date-wise for easy exam preparation.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gradient-to-r from-blue-100/50 to-indigo-100/50">
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[130px]">
                    Date
                  </th>
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[110px]">
                    Day
                  </th>
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[180px]">
                    Subject
                  </th>
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[160px]">
                    Paper Timing
                  </th>
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[120px]">
                    Duration
                  </th>
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[170px]">
                    Center / Room
                  </th>
                </tr>
              </thead>
              <tbody>
                {examData.map((exam, index) => (
                  <tr key={index} className="border-b hover:bg-blue-50/30 transition-colors">
                    <td className="p-2 sm:p-4 text-xs sm:text-sm font-medium text-slate-800">
                      {exam.date}
                    </td>
                    <td className="p-2 sm:p-4 text-xs sm:text-sm text-slate-700">
                      {exam.day}
                    </td>
                    <td className="p-2 sm:p-4 text-xs sm:text-sm">
                      <div
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getSubjectStyles(
                          exam.subject
                        )}`}
                      >
                        {exam.subject}
                      </div>
                    </td>
                    <td className="p-2 sm:p-4 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Clock className="h-3.5 w-3.5 text-slate-500" />
                        <span>{exam.time}</span>
                      </div>
                    </td>
                    <td className="p-2 sm:p-4 text-xs sm:text-sm text-slate-700">
                      {exam.duration}
                    </td>
                    <td className="p-2 sm:p-4 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 text-slate-700">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        <span>{exam.room}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-primary bg-primary/5">
        <CardContent className="p-4">
          <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Important Instructions
          </h3>
          <ul className="text-sm text-slate-600 space-y-1 list-disc ml-5">
            <li>Students must arrive 30 minutes before the paper starts.</li>
            <li>Original Roll Number Slip is mandatory for entry.</li>
            <li>Electronic gadgets, including smartwatches, are strictly prohibited.</li>
            <li>Calculators are allowed only for Mathematics and Physics papers.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
