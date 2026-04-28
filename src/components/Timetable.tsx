import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Download, MapPin, Printer, User } from "lucide-react";

const timeSlots = [
  "09:00 - 09:45",
  "09:45 - 10:30",
  "10:30 - 11:15",
  "11:15 - 11:30", // Break
  "11:30 - 12:15",
  "12:15 - 01:00",
  "01:00 - 02:00", // Lunch
  "02:00 - 02:45",
  "02:45 - 03:30",
];

const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;
type WeekDay = (typeof weekDays)[number];

type TimetableEntry =
  | { type: "theory"; subject: string; teacher: string; room: string }
  | { type: "break" | "lunch"; subject: string };

// Demo timetable shaped like the screenshot: each class shows subject + teacher + room.
const timetableData: Record<WeekDay, TimetableEntry[]> = {
  Monday: [
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Physics", teacher: "Prof. Muhammad Ali", room: "Lab-A", type: "theory" },
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "English", teacher: "Ms. Ayesha Malik", room: "103", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Biology", teacher: "Dr. Zainab Abbas", room: "104", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
  ],
  Tuesday: [
    { subject: "Physics", teacher: "Prof. Muhammad Ali", room: "105", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "English", teacher: "Ms. Ayesha Malik", room: "103", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Biology", teacher: "Dr. Zainab Abbas", room: "104", type: "theory" },
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Pakistan Studies", teacher: "Mr. Hamza Raza", room: "106", type: "theory" },
    { subject: "Urdu", teacher: "Mr. Salman Shah", room: "107", type: "theory" },
  ],
  Wednesday: [
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Biology", teacher: "Dr. Zainab Abbas", room: "104", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Physics", teacher: "Prof. Muhammad Ali", room: "105", type: "theory" },
    { subject: "English", teacher: "Ms. Ayesha Malik", room: "103", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Urdu", teacher: "Mr. Salman Shah", room: "107", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
  ],
  Thursday: [
    { subject: "English", teacher: "Ms. Ayesha Malik", room: "103", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Physics", teacher: "Prof. Muhammad Ali", room: "105", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Biology", teacher: "Dr. Zainab Abbas", room: "104", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Pakistan Studies", teacher: "Mr. Hamza Raza", room: "106", type: "theory" },
    { subject: "Urdu", teacher: "Mr. Salman Shah", room: "107", type: "theory" },
  ],
  Friday: [
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Mathematics", teacher: "Dr. Ahmed Khan", room: "101", type: "theory" },
    { subject: "Break", type: "break" },
    { subject: "English", teacher: "Ms. Ayesha Malik", room: "103", type: "theory" },
    { subject: "Physics", teacher: "Prof. Muhammad Ali", room: "105", type: "theory" },
    { subject: "Lunch", type: "lunch" },
    { subject: "Chemistry", teacher: "Dr. Fatima Sheikh", room: "102", type: "theory" },
    { subject: "Pakistan Studies", teacher: "Mr. Hamza Raza", room: "106", type: "theory" },
  ],
};

const getEntryCardClasses = (entry: TimetableEntry) => {
  if (entry.type === "break" || entry.type === "lunch") {
    return "bg-slate-50 text-slate-600 border-slate-200";
  }

  const subject = entry.subject.toLowerCase();
  if (subject.includes("math")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (subject.includes("physics")) return "bg-orange-50 text-orange-700 border-orange-200";
  if (subject.includes("chem")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (subject.includes("english")) return "bg-sky-50 text-sky-700 border-sky-200";
  if (subject.includes("bio")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  return "bg-blue-50 text-blue-700 border-blue-200";
};

export default function Timetable() {
  const handlePrint = () => {
    const timetableTable = document.querySelector(".overflow-x-auto table");

    if (!timetableTable) {
      alert("Timetable not found. Please try again.");
      return;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print the timetable.");
      return;
    }

    const styles = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 0;
          padding: 20px;
          background: white;
          color: #1f2937;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 12px;
        }
        
        .header h1 {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 10px 0;
        }
        
        .header p {
          font-size: 16px;
          margin: 5px 0;
          opacity: 0.9;
        }
        
        .badges {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-top: 15px;
        }
        
        .badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
        }
        
        .timetable-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          margin-bottom: 30px;
        }
        
        .timetable-header {
          background: #f8fafc;
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .timetable-header h2 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 5px 0;
          color: #1f2937;
        }
        
        .timetable-header p {
          color: #6b7280;
          margin: 0;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        
        th {
          background: #f1f5f9;
          padding: 15px;
          text-align: left;
          font-weight: 600;
          color: #1f2937;
          border-bottom: 2px solid #e2e8f0;
          min-width: 120px;
        }
        
        td {
          padding: 12px;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: top;
        }
        
        .time-cell {
          background: #f8fafc;
          font-weight: 500;
          color: #374151;
        }
        
        .subject-card {
          background: #eff6ff;
          border: 1px solid #dbeafe;
          border-radius: 12px;
          padding: 12px;
          margin: 2px;
        }
        
        .subject-name {
          font-weight: 700;
          color: #1e40af;
          margin-bottom: 8px;
        }
        
        .meta-row {
          display: flex;
          gap: 8px;
          align-items: center;
          color: #475569;
          font-size: 12px;
          line-height: 1.2;
          margin-top: 4px;
        }
        
        .meta-icon {
          width: 14px;
          height: 14px;
          flex: 0 0 14px;
        }
        
        .break-cell {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
          color: #6b7280;
          font-weight: 500;
        }
        
        @media print {
          body { padding: 0; }
          .header { background: #f3f4f6 !important; color: #1f2937 !important; }
          .timetable-container { box-shadow: none; border: 1px solid #d1d5db; }
        }
      </style>
    `;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Timetable</title>
          <meta charset="utf-8">
        </head>
        <body>
          ${styles}
          
          <div class="header">
            <h1>Timetable</h1>
            <p>Weekly schedule for students in Peshawar.</p>
            <div class="badges">
              <span class="badge">School Hours: 09:00 AM - 03:30 PM</span>
            </div>
          </div>
          
          <div class="timetable-container">
            <div class="timetable-header">
              <h2>Weekly Schedule</h2>
              <p>All subjects are shown directly in the table.</p>
            </div>
            
            ${timetableTable.outerHTML}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; color: #6b7280; border-top: 1px solid #e5e7eb;">
            <p>Downloaded from Student Portal • Date: ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    printWindow.onload = function () {
      setTimeout(() => {
        printWindow.print();
        setTimeout(() => printWindow.close(), 1000);
      }, 500);
    };
  };

  const handleDownload = () => {
    const timetableTable = document.querySelector(".overflow-x-auto table");

    if (!timetableTable) {
      alert("Timetable not found. Please try again.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Timetable</title>
          <meta charset="utf-8">
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
            
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              margin: 0;
              padding: 20px;
              background: white;
              color: #1f2937;
            }
            
            .header {
              text-align: center;
              margin-bottom: 30px;
              padding: 20px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              border-radius: 12px;
            }
            
            .header h1 {
              font-size: 28px;
              font-weight: 700;
              margin: 0 0 10px 0;
            }
            
            .header p {
              font-size: 16px;
              margin: 5px 0;
              opacity: 0.9;
            }
            
            .badges {
              display: flex;
              justify-content: center;
              gap: 15px;
              margin-top: 15px;
            }
            
            .badge {
              background: rgba(255, 255, 255, 0.2);
              padding: 8px 16px;
              border-radius: 20px;
              font-size: 14px;
              font-weight: 500;
            }
            
            .timetable-container {
              background: white;
              border-radius: 12px;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
              overflow: hidden;
              margin-bottom: 30px;
            }
            
            .timetable-header {
              background: #f8fafc;
              padding: 20px;
              border-bottom: 1px solid #e2e8f0;
            }
            
            .timetable-header h2 {
              font-size: 20px;
              font-weight: 600;
              margin: 0 0 5px 0;
              color: #1f2937;
            }
            
            .timetable-header p {
              color: #6b7280;
              margin: 0;
            }
            
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 14px;
            }
            
            th {
              background: #f1f5f9;
              padding: 15px;
              text-align: left;
              font-weight: 600;
              color: #1f2937;
              border-bottom: 2px solid #e2e8f0;
              min-width: 120px;
            }
            
            td {
              padding: 12px;
              border-bottom: 1px solid #f1f5f9;
              vertical-align: top;
            }
            
            .time-cell {
              background: #f8fafc;
              font-weight: 500;
              color: #374151;
            }
            
            .subject-card {
              background: #eff6ff;
              border: 1px solid #dbeafe;
              border-radius: 12px;
              padding: 12px;
              margin: 2px;
            }
            
            .subject-name {
              font-weight: 700;
              color: #1e40af;
              margin-bottom: 8px;
            }
            
            .meta-row {
              display: flex;
              gap: 8px;
              align-items: center;
              color: #475569;
              font-size: 12px;
              line-height: 1.2;
              margin-top: 4px;
            }
            
            .meta-icon {
              width: 14px;
              height: 14px;
              flex: 0 0 14px;
            }
            
            .break-cell {
              background: #f9fafb;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 12px;
              text-align: center;
              color: #6b7280;
              font-weight: 500;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Timetable</h1>
            <p>Weekly schedule for students in Peshawar.</p>
            <div class="badges">
              <span class="badge">School Hours: 09:00 AM - 03:30 PM</span>
            </div>
          </div>
          
          <div class="timetable-container">
            <div class="timetable-header">
              <h2>Weekly Schedule</h2>
              <p>All subjects are shown directly in the table.</p>
            </div>
            
            ${timetableTable.outerHTML}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; color: #6b7280; border-top: 1px solid #e5e7eb;">
            <p>Downloaded from Student Portal • Date: ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "class-10-timetable.html";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Timetable
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Simple weekly timetable for students in Peshawar.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2 text-xs sm:text-sm">
            <Badge variant="outline" className="w-fit">
              <Clock className="h-3 w-3 mr-1" />
              School Hours: 09:00 AM - 03:30 PM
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

      {/* Timetable with original-style layout (no subject click dialog) */}
      <Card className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 backdrop-blur-sm border shadow-card overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border-b">
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Clock className="h-5 w-5 text-blue-600" />
            <span className="text-lg sm:text-xl">Weekly Schedule</span>
          </CardTitle>
          <CardDescription className="text-blue-700/80 text-sm sm:text-base">
            Subject, teacher, and class location are shown in each slot.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gradient-to-r from-blue-100/50 to-indigo-100/50">
                  <th className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[100px] sm:min-w-[120px]">
                    Time
                  </th>
                  {weekDays.map((day) => (
                    <th
                      key={day}
                      className="text-left p-2 sm:p-4 font-semibold text-blue-900 text-xs sm:text-sm min-w-[120px] sm:min-w-[160px]"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, timeIndex) => (
                  <tr
                    key={time}
                    className="border-b hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="p-2 sm:p-4 font-semibold text-xs sm:text-sm bg-gradient-to-r from-blue-50/80 to-indigo-50/80 text-blue-800">
                      {time}
                    </td>
                    {weekDays.map((day) => {
                      const entry = timetableData[day][timeIndex];
                      const isBreak = entry.type === "break" || entry.type === "lunch";

                      return (
                        <td
                          key={`${day}-${timeIndex}`}
                          className="p-1 sm:p-2"
                        >
                          {isBreak ? (
                            <div
                              className={`rounded-xl border p-2 sm:p-3 h-full text-center font-semibold text-xs sm:text-sm ${getEntryCardClasses(
                                entry
                              )}`}
                            >
                              {entry.subject}
                            </div>
                          ) : (
                            <div
                              className={`rounded-xl border p-2 sm:p-3 h-full shadow-sm bg-white/60 backdrop-blur-sm ${getEntryCardClasses(
                                entry
                              )}`}
                            >
                              <div className="font-bold text-xs sm:text-sm leading-tight">
                                {entry.subject}
                              </div>
                              <div className="mt-2 space-y-1 text-[11px] sm:text-xs text-slate-600">
                                <div className="flex items-center gap-2">
                                  <User className="h-3.5 w-3.5 text-slate-500" />
                                  <span className="truncate">{entry.teacher}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                                  <span className="truncate">{entry.room}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}