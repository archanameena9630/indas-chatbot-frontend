 


// "use client";
// import { useState, useRef, useEffect } from "react";
// import { FaMicrophone, FaPaperPlane } from "react-icons/fa";
// import axios from "axios";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

 
// function getLevenshteinDistance(a, b) {
//   if (a.length === 0) return b.length;
//   if (b.length === 0) return a.length;

//   const matrix = [];
//   for (let i = 0; i <= b.length; i++) matrix[i] = [i];
//   for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

//   for (let i = 1; i <= b.length; i++) {
//     for (let j = 1; j <= a.length; j++) {
//       const cost = a[j - 1] === b[i - 1] ? 0 : 1;
//       matrix[i][j] = Math.min(
//         matrix[i - 1][j] + 1,
//         matrix[i][j - 1] + 1,
//         matrix[i - 1][j - 1] + cost
//       );
//     }
//   }

//   return matrix[b.length][a.length];
// }

// function isSimilar(input, target) {
//   const cleanedInput = input.toLowerCase().replace(/[^a-z]/g, "");
//   const cleanedTarget = target.toLowerCase().replace(/[^a-z]/g, "");
//   return (
//     cleanedInput.includes(cleanedTarget) ||
//     getLevenshteinDistance(cleanedInput, cleanedTarget) <= 3
//   );
// }

// export default function Chatbot() {
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Indas Printing Chatbot\nWelcome to Indas Printing! How can I help you today?" }
//   ]);
//   const [input, setInput] = useState("");
//   const [jobContext, setJobContext] = useState({ stage: null, tempJob: {} });
//   const [jobs, setJobs] = useState([]);
//   const [reportData, setReportData] = useState(null);
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };
 
//   const storedUser = JSON.parse(localStorage.getItem("user")) || {};
// const userName = storedUser.name || "Unknown User";
// const userEmail = storedUser.email || "Not Available";
// const userCompany = storedUser.company || "Not Available";
// const userContact = storedUser.contact || "Not Available";

//   const generatePDF = (job) => {
//     const doc = new jsPDF({
//       orientation: "landscape",
//       unit: "mm",
//       format: "a5",
//     });

//     // 🏷️ Title
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(18);
//     doc.text("Indas Printing", 105, 20, { align: "center" });

//     let currentY = 30; // Starting Y position for elements after the main title

//     // User Information Section (Moved to the top, under the main title)
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(10);
//     doc.setTextColor(0, 0, 0);
//     // Adjusted user info text to match the provided image
//     doc.text(userName, 15, currentY);
//     currentY += 7;
//     doc.text(`Email: ${userEmail}`, 15, currentY);
//     currentY += 7;
//     doc.text(`Company: ${userCompany}`, 15, currentY);
//     currentY += 7;
//     doc.text(`Contact: ${userContact}`, 15, currentY);
//     currentY += 12; // Space after contact details

     
//     // 🧾 Subtitle "Job Card Details"
//     doc.setFont("helvetica", "bold");
// doc.setFontSize(13);          // slightly larger for emphasis
// doc.setTextColor(0, 0, 0); 
//     doc.text("Job Card Details", 15, currentY);
//     currentY += 5; // Space after subtitle for the table

//     const jobDetails = [
//       ["Client Name", job.ClientName, "Job Name", job.JobName],
//       ["Order No / PO No", job.OrderNo, "Job Size", job.JobSize],
//       ["Paper Details", job.PaperDetails, "Delivery Date", job.DeliveryDate],
//       ["Job Date", job.JobDate, "Processes", Object.keys(job.Processes)
//         .filter(key => isNaN(key))
//         .join(", ")],
//     ];
// autoTable(doc, {
//   startY: currentY,
//   body: jobDetails,
//   theme: "grid",
//   styles: {
//     fontSize: 9,
//     cellPadding: 2,
//     lineWidth: 0.3,              // ✅ consistent border thickness
//     lineColor: [0, 0, 0],        // ✅ uniform black lines
//     halign: "left",
//     valign: "middle",
//     overflow: "linebreak",
//     whiteSpace: "pre-line",
//   },
//   headStyles: {
//     fillColor: [240, 240, 240],
//     textColor: [0, 0, 0],
//     lineColor: [0, 0, 0],        // ✅ black border in header
//     lineWidth: 0.3,              // ✅ same border thickness
//   },
//   bodyStyles: {
//     lineColor: [0, 0, 0],        // ✅ black borders in body
//     lineWidth: 0.3,              // ✅ consistent thickness
//   },
//   columnStyles: {
//     0: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
//     1: { cellWidth: 45 },
//     2: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
//     3: {
//       cellWidth: 65,
//       overflow: "linebreak",
//       whiteSpace: "pre-line",
//       minCellHeight: 10,
//     },
//   },
//   tableWidth: "wrap",
//   margin: { left: 15, right: 15 },

//   didParseCell: (data) => {
//     if (data.section === "body") {
//       if (data.column.index === 0 || data.column.index === 2) {
//         data.cell.styles.fontStyle = "bold";
//         data.cell.styles.textColor = [0, 0, 0]; // pure black for labels
//       } else {
//         data.cell.styles.fontStyle = "normal";
//         data.cell.styles.textColor = [30, 30, 30]; // ✅ same pure black (no lighter gray)
//       }
//     }
//   },

//   pageBreak: "avoid",
//   tableLineWidth: 0.3,          // ✅ ensures outer border matches inner borders
//   tableLineColor: [0, 0, 0],    // ✅ uniform border color everywhere
// });

 

//     const finalYForFooter = doc.lastAutoTable.finalY + 10;

//     // ✅ Center Footer Note
//     doc.setFont("helvetica", "italic");
//     doc.setFontSize(8);
//     doc.text(" Indas Printing Chatbot", 190, finalYForFooter + 10, { align: "right" }); // Align text to the right

//     doc.save("JobCard.pdf");
//   };

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input };
//     setMessages(prev => [...prev, userMessage]);
//     const messageText = input.trim();
//     setInput("");

//     // ------------------------
//     // 🟢 CREATE JOB CARD FLOW
//     // ------------------------
//      // 🟢 CREATE JOB CARD FLOW
// // ------------------------
// if (jobContext.stage === "awaitingCreateDetails") {
//   try {
//     const parts = messageText.split(",");
//     const storedUser = JSON.parse(localStorage.getItem("user")) || {};
//     const tempJob = {
//       ClientName: parts[0].trim(),
//       JobName: parts[1].trim(),
//       OrderNo: parts[2].trim(),
//       PaperDetails: parts[3].trim(),
//       JobSize: parts[4].trim(),
//      Processes: parts.slice(5).join(" ").split(/[\s,&]+/).filter(p => p.trim() !== "").map(p => p.trim()),

//       JobDate: new Date().toISOString().split("T")[0],
//       DeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
//       UserId: storedUser.id || storedUser.userId || 1
//     };

//     // ✅ Fixed line (was using parts[4] wrongly)
//     tempJob.Processes.forEach(p => (tempJob.Processes[p] = "Pending"));

//     setJobContext({ stage: "confirmCreate", tempJob });
//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Here is your Job Card Preview:\n\nClient Name: ${tempJob.ClientName}\nJob Name: ${tempJob.JobName}\nJob Date: ${tempJob.JobDate}\nOrder No / PO No: ${tempJob.OrderNo}\nPaper Details: ${tempJob.PaperDetails}\nJob Size: ${tempJob.JobSize}\nDelivery Date: ${tempJob.DeliveryDate}\nProcesses: ${Object.entries(tempJob.Processes)
//           .map(([k, v]) => `${k}: ${v}`)
//           .join(", ")}\n\nType "Confirm" to generate PDF or "Cancel" to restart.`
//       }
//     ]);
//   } catch {
//     setMessages(prev => [...prev, { sender: "bot", text: "Failed to parse details. Please follow the format properly." }]);
//   }
//   scrollToBottom();
//   return;
// }

// if (jobContext.stage === "confirmCreate") {
//   const normalizedInput = messageText.trim().toLowerCase();
//   const confirmKeywords = ["confirm", "yes", "ok", "okay", "haan", "ha", "done", "sure"];
//   const cancelKeywords = ["cancel", "no", "not now", "nahi"];

//  if (confirmKeywords.includes(normalizedInput)) {
//   try {
//     const res = await axios.post("http://localhost:5062/api/job/create", jobContext.tempJob, {
//       headers: { "Content-Type": "application/json" },
//     });

//     if (res.status === 200 || res.status === 201) {
//       generatePDF(jobContext.tempJob);

//       const linkHTML = `<a id='downloadLink' href='#' style='color:blue; text-decoration:underline;'>Click here to download your Job Card PDF.</a>`;

//       setMessages(prev => [
//         ...prev,
//         {
//           sender: "bot",
//           text: `✅ PDF generated successfully and Job Card added to our system!<br/>${linkHTML}`
//         }
//       ]);

//       setTimeout(() => {
//         const link = document.getElementById("downloadLink");
//         if (link) {
//           link.addEventListener("click", (e) => {
//             e.preventDefault();
//             generatePDF(jobContext.tempJob);
//           });
//         }
//       }, 500);
//     } else {
//       setMessages(prev => [
//         ...prev,
//         { sender: "bot", text: "⚠️ Failed to save Job Card (Server returned no response)." }
//       ]);
//     }
//   } catch (err) {
//     console.error(err);
//     setMessages(prev => [...prev, { sender: "bot", text: "❌ Failed to save Job Card. Please check backend." }]);
//   }

//   setJobContext({ stage: null, tempJob: {} });
// }
//  else if (cancelKeywords.includes(normalizedInput)) {
//     setJobContext({ stage: null, tempJob: {} });
//     setMessages(prev => [...prev, { sender: "bot", text: "Job creation canceled. Start over." }]);
//   }
//   scrollToBottom();
//   return;
// }

// if (
//   messageText.toLowerCase().includes("create job card") ||
//   messageText.toLowerCase().includes("job card banao") ||
//   messageText.toLowerCase().includes("new job") ||
//   messageText.toLowerCase().includes("job bnao")
// ){
//   setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
//   setMessages(prev => [
//     ...prev,
//     {
//       sender: "bot",
//       text: `Great! To create a Job Card, please provide all details in one message, comma-separated:\n- Client Name\n- Job Name\n- Order No / PO No\n- Paper Details\n- Job Size\n- Processes (e.g., Printing&Binding&Lamination&Cutting&Packaging)`
//     }
//   ]);
//   scrollToBottom();
//   return;
// }

//     // ------------------------
//     // 🟢 VIEW REPORT
//     // ------------------------
//      if (messageText.toLowerCase().includes("view report")||
//      messageText.toLowerCase().includes("report dikhana") ||
//    messageText.toLowerCase().includes("report dikhao")
//     ) {
//       try {
//         const storedUser = JSON.parse(localStorage.getItem("user")) || {};
//     const userId = storedUser.id || storedUser.userId || 1;

//     const res = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
//         const jobList = res.data || [];
//         setJobs(jobList);
       
//         if (jobList.length === 0) {
//   setMessages(prev => [
//     ...prev,
//     { sender: "bot", text: "You don’t have any job cards yet. Please create a new job card to view reports." }
//   ]);
//   scrollToBottom();
//   return;
// }

//         const total = jobList.length;
//         const completed = jobList.filter(j =>
//           Object.values(j.processes || {}).every(p => p === "Completed")
//         ).length;
//         const pending = total - completed;

//         // ✅ Store data for table rendering
//         setReportData({ total, completed, pending, jobList });

//         setMessages(prev => [
//           ...prev,
//           { sender: "bot", text: "Reports Summary generated successfully!" }
//         ]);
//       } catch {
//         setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch reports." }]);
//       }
//       scrollToBottom();
//       return;
//     }
//     // ------------------------
//     // 🟢 UPDATE STATUS
//     // ------------------------
//     // ------------------------
// // 🟢 UPDATE STATUS
// // ------------------------
//  if (messageText.toLowerCase().includes("update status")||
//  messageText.toLowerCase().includes("status update karo") ||
//   messageText.toLowerCase().includes("status badlo")) {
//       setJobContext({ stage: "awaitingJobName" });
//       setMessages(prev => [
//         ...prev,
//         { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" }
//       ]);
//       scrollToBottom();
//       return;
//     }

//     if (jobContext.stage === "awaitingJobName") {
//       const jobName = messageText.trim();
//       try {
//         const storedUser = JSON.parse(localStorage.getItem("user")) || {};
// const userId = storedUser.id || storedUser.userId || 1;
// const jobRes = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
//         const foundJob = jobRes.data.find(
//           (j) => j.jobName.toLowerCase() === jobName.toLowerCase()
//         );

//         if (!foundJob) {
//           setMessages(prev => [
//             ...prev,
//             { sender: "bot", text: "Job not found. Please check the Job Name." }
//           ]);
//           setJobContext({ stage: null });
//           scrollToBottom();
//           return;
//         }

//         // ✅ FIXED: Clean readable status
//        let processesData = foundJob.processes;
//     if (typeof processesData === "string") {
//       try {
//         const arr = JSON.parse(processesData);
//         // ✅ If it's an array like ["Printing","Binding"], make all Pending
//         if (Array.isArray(arr)) {
//           processesData = {};
//           arr.forEach(p => (processesData[p.trim()] = "Pending"));
//         } else {
//           processesData = arr;
//         }
//       } catch {
//         processesData = {};
//       }
//     }

//         const allStatuses = Object.entries(processesData || {})
//       .map(([p, s]) => `${p}: ${s}`)
//       .join(", ");

//     foundJob.processes = processesData;

//     setJobContext({ stage: "awaitingProcessUpdate", tempJob: foundJob });
//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Current status for ${foundJob.jobName}: ${allStatuses}.\nPlease type the processes that are now completed, separated by commas (e.g., Printing, Binding, Lamination, Cutting, Packaging). To cancel, type "Cancel."`
//       }
//     ]);
//   } catch {
//     setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch job details." }]);
//   }
//   scrollToBottom();
//   return;
// }

//     if (jobContext.stage === "awaitingProcessUpdate") {
//       if (messageText.toLowerCase() === "cancel") {
//         setMessages(prev => [...prev, { sender: "bot", text: "Update canceled." }]);
//         setJobContext({ stage: null, tempJob: {} });
//         scrollToBottom();
//         return;
//       }

//       const completedProcesses = messageText.split(",").map((p) => p.trim());
//       const updatedJob = { ...jobContext.tempJob };

//       for (const process of completedProcesses) {
//         if (updatedJob.processes[process]) {
//           updatedJob.processes[process] = "Completed";
//         }
//       }

//       try {
//         await axios.put(`http://localhost:5062/api/job/update/${updatedJob.id}`, completedProcesses);

//         setMessages(prev => [
//           ...prev,
//           {
//             sender: "bot",
//             text: `✅ Status updated successfully for ${updatedJob.jobName}: ${completedProcesses.join(", ")} completed.`
//           }
//         ]);
//       } catch {
//         setMessages(prev => [...prev, { sender: "bot", text: "Failed to update job status." }]);
//       }

//       setJobContext({ stage: null, tempJob: {} });
//       scrollToBottom();
//       return;
//     }

//     // ------------------------
//     // 🟢 DEFAULT CHAT RESPONSE
//     // ------------------------
//     // 🟢 DEFAULT CHAT RESPONSE (with auto understanding)
// try {
//   const res = await axios.post("http://localhost:5062/api/job/chat", {
//     userMessage: messageText,
//   });

//   const aiResponse = res.data.trim().toLowerCase();

//   if (aiResponse.includes("create job card")) {
//     setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
//     setMessages((prev) => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Great! To create a Job Card, please provide all details in one message, comma-separated:
// - Client Name
// - Job Name
// - Order No / PO No
// - Paper Details
// - Job Size
// - Processes (e.g., Printing&Binding&Lamination)`,
//       },
//     ]);
//   } else if (aiResponse.includes("update status")) {
//     setJobContext({ stage: "awaitingJobName" });
//     setMessages((prev) => [
//       ...prev,
//       { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" },
//     ]);
//   } else if (aiResponse.includes("view report")) {
//     const reportRes = await axios.get("http://localhost:5062/api/job/reports");
//     const jobList = reportRes.data || [];
//     const total = jobList.length;
//     const completed = jobList.filter(j =>
//       Object.values(j.processes || {}).every(p => p === "Completed")
//     ).length;
//     const pending = total - completed;
//     setReportData({ total, completed, pending, jobList });

//     setMessages(prev => [
//       ...prev,
//       { sender: "bot", text: "Reports Summary generated successfully!" },
//     ]);
//   } else {
//     setMessages(prev => [...prev, { sender: "bot", text: res.data }]);
//   }
// } catch {
//   setMessages(prev => [...prev, { sender: "bot", text: "Error contacting AI." }]);
// }


//     scrollToBottom();
//   };

//   const startVoice = () => {
//     if (!("webkitSpeechRecognition" in window)) {
//       alert("Voice recognition not supported in this browser.");
//       return;
//     }
//     const recognition = new window.webkitSpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;

//     recognition.onstart = () => {
//       setMessages(prev => [...prev, { sender: "bot", text: "Listening..." }]);
//     };

//     recognition.onresult = event => {
//       const transcript = event.results[0][0].transcript;
//       setInput(transcript);
//       setTimeout(sendMessage, 100);
//     };

//     recognition.onerror = () => {
//       setMessages(prev => [...prev, { sender: "bot", text: "Could not understand your voice." }]);
//     };

//     recognition.start();
//   };

// return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-2 sm:p-4">
//       <div className="max-w-full sm:max-w-xl mx-auto w-full flex flex-col h-full bg-[#F8FFFF] rounded-2xl shadow-lg border border-[#81D8D0]/50 overflow-hidden">
        
//         {/* Header */}
//         <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-[#00796B] py-4 sm:py-6 border-b border-[#81D8D0]/40 tracking-wide">
//           Indas Printing Chatbot
//         </h1>

//         {/* Chat Area */}
//         <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3 bg-gradient-to-b from-[#F8FFFF] to-[#CFFAF7]">
//           {messages.map((m, idx) => (
//             <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
//               <div
//                 className={`px-3 sm:px-4 py-2 sm:py-3 rounded-2xl max-w-[80%] break-words shadow-sm text-sm sm:text-base ${
//                   m.sender === "user"
//                     ? "bg-[#00A693] text-white rounded-br-none"
//                     : "bg-[#81D8D0] text-[#004D40] rounded-bl-none border border-[#00CCCC]/50"
//                 }`}
//               >
//                 <div dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, "<br/>") }} />

//                 {/* Report Table */}
//                 {m.sender === "bot" && m.text.includes("Reports Summary") && reportData && (
//                   <div className="mt-4 bg-white rounded-2xl shadow-md border border-[#81D8D0]/60 p-3 sm:p-4">
//                     <h3 className="font-semibold text-[#00695C] text-lg mb-3 text-center">
//                       📊 Reports Summary
//                     </h3>

//                     <div className="text-xs sm:text-sm text-gray-700 mb-3 text-center space-x-2">
//                       <span className="inline-block bg-[#CFFAF7] text-[#00695C] px-2 sm:px-3 py-1 rounded-full">
//                         Total: <b>{reportData.total}</b>
//                       </span>
//                       <span className="inline-block bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full">
//                         Completed: <b>{reportData.completed}</b>
//                       </span>
//                       <span className="inline-block bg-amber-100 text-amber-800 px-2 sm:px-3 py-1 rounded-full">
//                         Pending: <b>{reportData.pending}</b>
//                       </span>
//                     </div>

//                     <div className="overflow-x-auto max-h-64">
//                       <table className="min-w-[600px] w-full text-xs sm:text-sm border border-[#81D8D0]/40 rounded-lg">
//                         <thead className="bg-[#00A693] text-white sticky top-0">
//                           <tr>
//                             <th className="p-3 text-left">Job Name</th>
//                             <th className="p-3 text-left">Client</th>
//                             <th className="p-3 text-left">Job Date</th>
//                             <th className="p-3 text-left">Status</th>
//                             <th className="p-3 text-left">Delivery</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {reportData.jobList.map((j, i) => {
//                             const allCompleted = Object.values(j.processes || {}).every(p => p === "Completed");
//                             const status = allCompleted ? "Completed" : "Pending";
//                             return (
//                               <tr
//                                 key={i}
//                                 className={`${
//                                   i % 2 === 0 ? "bg-[#E0F7F6]" : "bg-white"
//                                 } hover:bg-[#CFFAF7] transition`}
//                               >
//                                 <td className="p-3 border-t border-gray-200 font-medium text-gray-800">{j.jobName}</td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">{j.clientName}</td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">
//                                   {new Date(j.jobDate).toLocaleDateString()}
//                                 </td>
//                                 <td
//                                   className={`p-3 border-t font-semibold ${
//                                     status === "Completed" ? "text-green-600" : "text-amber-600"
//                                   }`}
//                                 >
//                                   {status}
//                                 </td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">
//                                   {new Date(j.deliveryDate).toLocaleDateString()}
//                                 </td>
//                               </tr>
//                             );
//                           })}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Area */}
//         <div className="flex items-center p-3 sm:p-5 border-t border-[#81D8D0]/40 bg-[#F8FFFF] gap-2 sm:gap-3 shadow-inner">
//           <input
//             className="flex-1 p-2 sm:p-3 rounded-full border border-[#00CCCC] focus:outline-none focus:ring-2 focus:ring-[#00A693] text-gray-800 text-sm sm:text-base placeholder-gray-400"
//             placeholder="Type a message..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           />
//           <button
//             onClick={startVoice}
//             className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00CCCC] text-white hover:bg-[#00A693] transition shadow"
//           >
//             <FaMicrophone />
//           </button>
//           <button
//             onClick={sendMessage}
//             className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00A693] text-white hover:bg-[#00796B] transition shadow"
//           >
//             <FaPaperPlane />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

// }




"use client";
import { useState, useRef, useEffect } from "react";
import { FaMicrophone, FaPaperPlane } from "react-icons/fa";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

 
function getLevenshteinDistance(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

function isSimilar(input, target) {
  const cleanedInput = input.toLowerCase().replace(/[^a-z]/g, "");
  const cleanedTarget = target.toLowerCase().replace(/[^a-z]/g, "");
  return (
    cleanedInput.includes(cleanedTarget) ||
    getLevenshteinDistance(cleanedInput, cleanedTarget) <= 3
  );
}

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Indas Printing Chatbot\nWelcome to Indas Printing! How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [jobContext, setJobContext] = useState({ stage: null, tempJob: {} });
  const [jobs, setJobs] = useState([]);
  const [reportData, setReportData] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
 
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
const userName = storedUser.name || "Unknown User";
const userEmail = storedUser.email || "Not Available";
const userCompany = storedUser.company || "Not Available";
const userContact = storedUser.contact || "Not Available";

  const generatePDF = (job) => {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a5",
    });

    // 🏷️ Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Indas Printing", 105, 20, { align: "center" });

    let currentY = 30; // Starting Y position for elements after the main title

    // User Information Section (Moved to the top, under the main title)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    // Adjusted user info text to match the provided image
    doc.text(userName, 15, currentY);
    currentY += 7;
    doc.text(`Email: ${userEmail}`, 15, currentY);
    currentY += 7;
    doc.text(`Company: ${userCompany}`, 15, currentY);
    currentY += 7;
    doc.text(`Contact: ${userContact}`, 15, currentY);
    currentY += 12; // Space after contact details

     
    // 🧾 Subtitle "Job Card Details"
    doc.setFont("helvetica", "bold");
doc.setFontSize(13);          // slightly larger for emphasis
doc.setTextColor(0, 0, 0); 
    doc.text("Job Card Details", 15, currentY);
    currentY += 5; // Space after subtitle for the table

    const jobDetails = [
      ["Client Name", job.ClientName, "Job Name", job.JobName],
      ["Order No / PO No", job.OrderNo, "Job Size", job.JobSize],
      ["Paper Details", job.PaperDetails, "Delivery Date", job.DeliveryDate],
      ["Job Date", job.JobDate, "Processes", Object.keys(job.Processes)
        .filter(key => isNaN(key))
        .join(", ")],
    ];
autoTable(doc, {
  startY: currentY,
  body: jobDetails,
  theme: "grid",
  styles: {
    fontSize: 9,
    cellPadding: 2,
    lineWidth: 0.3,              // ✅ consistent border thickness
    lineColor: [0, 0, 0],        // ✅ uniform black lines
    halign: "left",
    valign: "middle",
    overflow: "linebreak",
    whiteSpace: "pre-line",
  },
  headStyles: {
    fillColor: [240, 240, 240],
    textColor: [0, 0, 0],
    lineColor: [0, 0, 0],        // ✅ black border in header
    lineWidth: 0.3,              // ✅ same border thickness
  },
  bodyStyles: {
    lineColor: [0, 0, 0],        // ✅ black borders in body
    lineWidth: 0.3,              // ✅ consistent thickness
  },
  columnStyles: {
    0: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
    1: { cellWidth: 45 },
    2: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
    3: {
      cellWidth: 65,
      overflow: "linebreak",
      whiteSpace: "pre-line",
      minCellHeight: 10,
    },
  },
  tableWidth: "wrap",
  margin: { left: 15, right: 15 },

  didParseCell: (data) => {
    if (data.section === "body") {
      if (data.column.index === 0 || data.column.index === 2) {
        data.cell.styles.fontStyle = "bold";
        data.cell.styles.textColor = [0, 0, 0]; // pure black for labels
      } else {
        data.cell.styles.fontStyle = "normal";
        data.cell.styles.textColor = [30, 30, 30]; // ✅ same pure black (no lighter gray)
      }
    }
  },

  pageBreak: "avoid",
  tableLineWidth: 0.3,          // ✅ ensures outer border matches inner borders
  tableLineColor: [0, 0, 0],    // ✅ uniform border color everywhere
});

 

    const finalYForFooter = doc.lastAutoTable.finalY + 10;

    // ✅ Center Footer Note
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.text(" Indas Printing Chatbot", 190, finalYForFooter + 10, { align: "right" }); // Align text to the right

    doc.save("JobCard.pdf");
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    const messageText = input.trim();
    setInput("");

     
// 🟢 CREATE JOB CARD FLOW
// ------------------------
if (jobContext.stage === "awaitingCreateDetails") {
  try {
    const parts = messageText.split(",");
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};

    const tempJob = {
      ClientName: parts[0].trim(),
      JobName: parts[1].trim(),
      OrderNo: parts[2].trim(),
      PaperDetails: parts[3].trim(),
      JobSize: parts[4].trim(),
      Processes: parts
        .slice(5)
        .join(" ")
        .split(/[\s,&]+/)
        .filter(p => p.trim() !== "")
        .map(p => p.trim()),

      JobDate: new Date().toISOString().split("T")[0],
      DeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      UserId: storedUser.id || storedUser.userId || 1,
    };

    // ✅ Set process status
    tempJob.Processes.forEach(p => (tempJob.Processes[p] = "Pending"));

    setJobContext({ stage: "confirmCreate", tempJob });

    setMessages(prev => [
      ...prev,
      {
        sender: "bot",
        text: `Here is your Job Card Preview:\n\nClient Name: ${tempJob.ClientName}\nJob Name: ${tempJob.JobName}\nJob Date: ${tempJob.JobDate}\nOrder No / PO No: ${tempJob.OrderNo}\nPaper Details: ${tempJob.PaperDetails}\nJob Size: ${tempJob.JobSize}\nDelivery Date: ${tempJob.DeliveryDate}\nProcesses: ${Object.entries(
          tempJob.Processes
        )
          .map(([k, v]) => `${k}: ${v}`)
          .join(", ")}\n\nType "Confirm" to generate PDF, "Cancel" to restart, or "Edit" to change details.`,
      },
    ]);
  } catch {
    setMessages(prev => [
      ...prev,
      { sender: "bot", text: "❌ Invalid format. Please follow the example correctly." },
    ]);
  }
  scrollToBottom();
  return;
}

// 🟡 CONFIRM / CANCEL / EDIT STAGE
if (jobContext.stage === "confirmCreate") {
  const normalizedInput = messageText.trim().toLowerCase();
  const confirmKeywords = ["confirm", "yes", "ok", "okay", "haan", "ha", "done", "sure"];
  const cancelKeywords = ["cancel", "no", "not now", "nahi"];
  const editKeywords = ["edit", "change", "modify", "update"];

  // ✅ EDIT OPTION
  if (editKeywords.includes(normalizedInput)) {
    setJobContext({ stage: "editing", tempJob: jobContext.tempJob });
    setMessages(prev => [
      ...prev,
      {
        sender: "bot",
        text: `Please re-enter the details in this format:\nClient Name, Job Name, Order No, Paper Details, Job Size, Processes\n\nExample:\nIndas Printing, Visiting Card, ORD-45, Matte 250 GSM, A5, Printing&Cutting`,
      },
    ]);
    scrollToBottom();
    return;
  }

  // ✅ CONFIRM OPTION
  if (confirmKeywords.includes(normalizedInput)) {
    try {
      const res = await axios.post(
        "http://localhost:5062/api/job/create",
        jobContext.tempJob,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 200 || res.status === 201) {
        generatePDF(jobContext.tempJob);

        const linkHTML = `<a id='downloadLink' href='#' style='color:blue; text-decoration:underline;'>Click here to download your Job Card PDF.</a>`;

        setMessages(prev => [
          ...prev,
          {
            sender: "bot",
            text: `✅ PDF generated successfully and Job Card added to our system!<br/>${linkHTML}`,
          },
        ]);

        setTimeout(() => {
          const link = document.getElementById("downloadLink");
          if (link) {
            link.addEventListener("click", e => {
              e.preventDefault();
              generatePDF(jobContext.tempJob);
            });
          }
        }, 500);
      } else {
        setMessages(prev => [
          ...prev,
          { sender: "bot", text: "⚠️ Failed to save Job Card (Server error)." },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "❌ Error connecting to backend." },
      ]);
    }

    setJobContext({ stage: null, tempJob: {} });
  }

  // ❌ CANCEL OPTION
  else if (cancelKeywords.includes(normalizedInput)) {
    setJobContext({ stage: null, tempJob: {} });
    setMessages(prev => [
      ...prev,
      { sender: "bot", text: "Job creation canceled. Start over." },
    ]);
  }

  scrollToBottom();
  return;
}

// 🟠 EDITING STAGE
if (jobContext.stage === "editing") {
  try {
    const parts = messageText.split(",");
    const tempJob = { ...jobContext.tempJob };

    tempJob.ClientName = parts[0]?.trim() || tempJob.ClientName;
    tempJob.JobName = parts[1]?.trim() || tempJob.JobName;
    tempJob.OrderNo = parts[2]?.trim() || tempJob.OrderNo;
    tempJob.PaperDetails = parts[3]?.trim() || tempJob.PaperDetails;
    tempJob.JobSize = parts[4]?.trim() || tempJob.JobSize;
    tempJob.Processes = parts
      .slice(5)
      .join(" ")
      .split(/[\s,&]+/)
      .filter(p => p.trim() !== "")
      .map(p => p.trim());

    tempJob.Processes.forEach(p => (tempJob.Processes[p] = "Pending"));

    setJobContext({ stage: "confirmCreate", tempJob });
    setMessages(prev => [
      ...prev,
      {
        sender: "bot",
        text: `✅ Details updated!\n\nClient Name: ${tempJob.ClientName}\nJob Name: ${tempJob.JobName}\nOrder No / PO No: ${tempJob.OrderNo}\nPaper Details: ${tempJob.PaperDetails}\nJob Size: ${tempJob.JobSize}\nProcesses: ${Object.entries(tempJob.Processes)
          .map(([k, v]) => `${k}: ${v}`)
          .join(", ")}\n\nType "Confirm" to generate PDF or "Cancel" to restart.`,
      },
    ]);
  } catch {
    setMessages(prev => [
      ...prev,
      { sender: "bot", text: "❌ Failed to update details. Please recheck format." },
    ]);
  }
  scrollToBottom();
  return;
}

// 🟣 START NEW JOB
if (
  messageText.toLowerCase().includes("create job card") ||
  messageText.toLowerCase().includes("job card banao") ||
  messageText.toLowerCase().includes("new job") ||
  messageText.toLowerCase().includes("job bnao")
) {
  setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
  setMessages(prev => [
    ...prev,
    {
      sender: "bot",
      text: `Great! To create a Job Card, please provide all details in one message, comma-separated:\n- Client Name\n- Job Name\n- Order No / PO No\n- Paper Details\n- Job Size\n- Processes (e.g., Printing&Binding&Lamination&Cutting&Packaging)`,
    },
  ]);
  scrollToBottom();
  return;
}


    // ------------------------
    // 🟢 VIEW REPORT
    // ------------------------
     if (messageText.toLowerCase().includes("view report")||
     messageText.toLowerCase().includes("report dikhana") ||
   messageText.toLowerCase().includes("report dikhao")
    ) {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    const userId = storedUser.id || storedUser.userId || 1;

    const res = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
        const jobList = res.data || [];
        setJobs(jobList);
       
        if (jobList.length === 0) {
  setMessages(prev => [
    ...prev,
    { sender: "bot", text: "You don’t have any job cards yet. Please create a new job card to view reports." }
  ]);
  scrollToBottom();
  return;
}

        const total = jobList.length;
        const completed = jobList.filter(j =>
          Object.values(j.processes || {}).every(p => p === "Completed")
        ).length;
        const pending = total - completed;

        // ✅ Store data for table rendering
        setReportData({ total, completed, pending, jobList });

        setMessages(prev => [
          ...prev,
          { sender: "bot", text: "Reports Summary generated successfully!" }
        ]);
      } catch {
        setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch reports." }]);
      }
      scrollToBottom();
      return;
    }
    // ------------------------
    // 🟢 UPDATE STATUS
    // ------------------------
    // ------------------------
// 🟢 UPDATE STATUS
// ------------------------
 if (messageText.toLowerCase().includes("update status")||
 messageText.toLowerCase().includes("status update karo") ||
  messageText.toLowerCase().includes("status badlo")) {
      setJobContext({ stage: "awaitingJobName" });
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" }
      ]);
      scrollToBottom();
      return;
    }

    if (jobContext.stage === "awaitingJobName") {
      const jobName = messageText.trim();
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || {};
const userId = storedUser.id || storedUser.userId || 1;
const jobRes = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
        const foundJob = jobRes.data.find(
          (j) => j.jobName.toLowerCase() === jobName.toLowerCase()
        );

        if (!foundJob) {
          setMessages(prev => [
            ...prev,
            { sender: "bot", text: "Job not found. Please check the Job Name." }
          ]);
          setJobContext({ stage: null });
          scrollToBottom();
          return;
        }

        // ✅ FIXED: Clean readable status
       let processesData = foundJob.processes;
    if (typeof processesData === "string") {
      try {
        const arr = JSON.parse(processesData);
        // ✅ If it's an array like ["Printing","Binding"], make all Pending
        if (Array.isArray(arr)) {
          processesData = {};
          arr.forEach(p => (processesData[p.trim()] = "Pending"));
        } else {
          processesData = arr;
        }
      } catch {
        processesData = {};
      }
    }

        const allStatuses = Object.entries(processesData || {})
      .map(([p, s]) => `${p}: ${s}`)
      .join(", ");

    foundJob.processes = processesData;

    setJobContext({ stage: "awaitingProcessUpdate", tempJob: foundJob });
    setMessages(prev => [
      ...prev,
      {
        sender: "bot",
        text: `Current status for ${foundJob.jobName}: ${allStatuses}.\nPlease type the processes that are now completed, separated by commas (e.g., Printing, Binding, Lamination, Cutting, Packaging). To cancel, type "Cancel."`
      }
    ]);
  } catch {
    setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch job details." }]);
  }
  scrollToBottom();
  return;
}

    if (jobContext.stage === "awaitingProcessUpdate") {
      if (messageText.toLowerCase() === "cancel") {
        setMessages(prev => [...prev, { sender: "bot", text: "Update canceled." }]);
        setJobContext({ stage: null, tempJob: {} });
        scrollToBottom();
        return;
      }

      const completedProcesses = messageText.split(",").map((p) => p.trim());
      const updatedJob = { ...jobContext.tempJob };

      for (const process of completedProcesses) {
        if (updatedJob.processes[process]) {
          updatedJob.processes[process] = "Completed";
        }
      }

      try {
        await axios.put(`http://localhost:5062/api/job/update/${updatedJob.id}`, completedProcesses);

        setMessages(prev => [
          ...prev,
          {
            sender: "bot",
            text: `✅ Status updated successfully for ${updatedJob.jobName}: ${completedProcesses.join(", ")} completed.`
          }
        ]);
      } catch {
        setMessages(prev => [...prev, { sender: "bot", text: "Failed to update job status." }]);
      }

      setJobContext({ stage: null, tempJob: {} });
      scrollToBottom();
      return;
    }

    // ------------------------
    // 🟢 DEFAULT CHAT RESPONSE
    // ------------------------
    // 🟢 DEFAULT CHAT RESPONSE (with auto understanding)
try {
  const res = await axios.post("http://localhost:5062/api/job/chat", {
    userMessage: messageText,
  });

  const aiResponse = res.data.trim().toLowerCase();

  if (aiResponse.includes("create job card")) {
    setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `Great! To create a Job Card, please provide all details in one message, comma-separated:
- Client Name
- Job Name
- Order No / PO No
- Paper Details
- Job Size
- Processes (e.g., Printing&Binding&Lamination)`,
      },
    ]);
  } else if (aiResponse.includes("update status")) {
    setJobContext({ stage: "awaitingJobName" });
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" },
    ]);
  } else if (aiResponse.includes("view report")) {
    const reportRes = await axios.get("http://localhost:5062/api/job/reports");
    const jobList = reportRes.data || [];
    const total = jobList.length;
    const completed = jobList.filter(j =>
      Object.values(j.processes || {}).every(p => p === "Completed")
    ).length;
    const pending = total - completed;
    setReportData({ total, completed, pending, jobList });

    setMessages(prev => [
      ...prev,
      { sender: "bot", text: "Reports Summary generated successfully!" },
    ]);
  } else {
    setMessages(prev => [...prev, { sender: "bot", text: res.data }]);
  }
} catch {
  setMessages(prev => [...prev, { sender: "bot", text: "Error contacting AI." }]);
}


    scrollToBottom();
  };

  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setMessages(prev => [...prev, { sender: "bot", text: "Listening..." }]);
    };

    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setTimeout(sendMessage, 100);
    };

    recognition.onerror = () => {
      setMessages(prev => [...prev, { sender: "bot", text: "Could not understand your voice." }]);
    };

    recognition.start();
  };

return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-2 sm:p-4">
      <div className="max-w-full sm:max-w-xl mx-auto w-full flex flex-col h-full bg-[#F8FFFF] rounded-2xl shadow-lg border border-[#81D8D0]/50 overflow-hidden">
        
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-[#00796B] py-4 sm:py-6 border-b border-[#81D8D0]/40 tracking-wide">
          Indas Printing Chatbot
        </h1>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3 bg-gradient-to-b from-[#F8FFFF] to-[#CFFAF7]">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`px-3 sm:px-4 py-2 sm:py-3 rounded-2xl max-w-[80%] break-words shadow-sm text-sm sm:text-base ${
                  m.sender === "user"
                    ? "bg-[#00A693] text-white rounded-br-none"
                    : "bg-[#81D8D0] text-[#004D40] rounded-bl-none border border-[#00CCCC]/50"
                }`}
              >
                <div dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, "<br/>") }} />

                {/* Report Table */}
                {m.sender === "bot" && m.text.includes("Reports Summary") && reportData && (
                  <div className="mt-4 bg-white rounded-2xl shadow-md border border-[#81D8D0]/60 p-3 sm:p-4">
                    <h3 className="font-semibold text-[#00695C] text-lg mb-3 text-center">
                      📊 Reports Summary
                    </h3>

                    <div className="text-xs sm:text-sm text-gray-700 mb-3 text-center space-x-2">
                      <span className="inline-block bg-[#CFFAF7] text-[#00695C] px-2 sm:px-3 py-1 rounded-full">
                        Total: <b>{reportData.total}</b>
                      </span>
                      <span className="inline-block bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full">
                        Completed: <b>{reportData.completed}</b>
                      </span>
                      <span className="inline-block bg-amber-100 text-amber-800 px-2 sm:px-3 py-1 rounded-full">
                        Pending: <b>{reportData.pending}</b>
                      </span>
                    </div>

                    <div className="overflow-x-auto max-h-64">
                      <table className="min-w-[600px] w-full text-xs sm:text-sm border border-[#81D8D0]/40 rounded-lg">
                        <thead className="bg-[#00A693] text-white sticky top-0">
                          <tr>
                            <th className="p-3 text-left">Job Name</th>
                            <th className="p-3 text-left">Client</th>
                            <th className="p-3 text-left">Job Date</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Delivery</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportData.jobList.map((j, i) => {
                            const allCompleted = Object.values(j.processes || {}).every(p => p === "Completed");
                            const status = allCompleted ? "Completed" : "Pending";
                            return (
                              <tr
                                key={i}
                                className={`${
                                  i % 2 === 0 ? "bg-[#E0F7F6]" : "bg-white"
                                } hover:bg-[#CFFAF7] transition`}
                              >
                                <td className="p-3 border-t border-gray-200 font-medium text-gray-800">{j.jobName}</td>
                                <td className="p-3 border-t border-gray-200 text-gray-600">{j.clientName}</td>
                                <td className="p-3 border-t border-gray-200 text-gray-600">
                                  {new Date(j.jobDate).toLocaleDateString()}
                                </td>
                                <td
                                  className={`p-3 border-t font-semibold ${
                                    status === "Completed" ? "text-green-600" : "text-amber-600"
                                  }`}
                                >
                                  {status}
                                </td>
                                <td className="p-3 border-t border-gray-200 text-gray-600">
                                  {new Date(j.deliveryDate).toLocaleDateString()}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex items-center p-3 sm:p-5 border-t border-[#81D8D0]/40 bg-[#F8FFFF] gap-2 sm:gap-3 shadow-inner">
          <input
            className="flex-1 p-2 sm:p-3 rounded-full border border-[#00CCCC] focus:outline-none focus:ring-2 focus:ring-[#00A693] text-gray-800 text-sm sm:text-base placeholder-gray-400"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={startVoice}
            className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00CCCC] text-white hover:bg-[#00A693] transition shadow"
          >
            <FaMicrophone />
          </button>
          <button
            onClick={sendMessage}
            className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00A693] text-white hover:bg-[#00796B] transition shadow"
          >
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
}







// "use client";
// import { useState, useRef, useEffect } from "react";
// import { FaMicrophone, FaPaperPlane } from "react-icons/fa";
// import axios from "axios";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

 
// function getLevenshteinDistance(a, b) {
//   if (a.length === 0) return b.length;
//   if (b.length === 0) return a.length;

//   const matrix = [];
//   for (let i = 0; i <= b.length; i++) matrix[i] = [i];
//   for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

//   for (let i = 1; i <= b.length; i++) {
//     for (let j = 1; j <= a.length; j++) {
//       const cost = a[j - 1] === b[i - 1] ? 0 : 1;
//       matrix[i][j] = Math.min(
//         matrix[i - 1][j] + 1,
//         matrix[i][j - 1] + 1,
//         matrix[i - 1][j - 1] + cost
//       );
//     }
//   }

//   return matrix[b.length][a.length];
// }

// function isSimilar(input, target) {
//   const cleanedInput = input.toLowerCase().replace(/[^a-z]/g, "");
//   const cleanedTarget = target.toLowerCase().replace(/[^a-z]/g, "");
//   return (
//     cleanedInput.includes(cleanedTarget) ||
//     getLevenshteinDistance(cleanedInput, cleanedTarget) <= 3
//   );
// }

// export default function Chatbot() {
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Indas Printing Chatbot\nWelcome to Indas Printing! How can I help you today?" }
//   ]);
//   const [input, setInput] = useState("");
//   const [jobContext, setJobContext] = useState({ stage: null, tempJob: {} });
//   const [jobs, setJobs] = useState([]);
//   const [reportData, setReportData] = useState(null);
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };
 
//   const storedUser = JSON.parse(localStorage.getItem("user")) || {};
// const userName = storedUser.name || "Unknown User";
// const userEmail = storedUser.email || "Not Available";
// const userCompany = storedUser.company || "Not Available";
// const userContact = storedUser.contact || "Not Available";

//   const generatePDF = (job) => {
//     const doc = new jsPDF({
//       orientation: "landscape",
//       unit: "mm",
//       format: "a5",
//     });

//     // 🏷️ Title
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(18);
//     doc.text("Indas Printing", 105, 20, { align: "center" });

//     let currentY = 30; // Starting Y position for elements after the main title

//     // User Information Section (Moved to the top, under the main title)
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(10);
//     doc.setTextColor(0, 0, 0);
//     // Adjusted user info text to match the provided image
//     doc.text(userName, 15, currentY);
//     currentY += 7;
//     doc.text(`Email: ${userEmail}`, 15, currentY);
//     currentY += 7;
//     doc.text(`Company: ${userCompany}`, 15, currentY);
//     currentY += 7;
//     doc.text(`Contact: ${userContact}`, 15, currentY);
//     currentY += 12; // Space after contact details

     
//     // 🧾 Subtitle "Job Card Details"
//     doc.setFont("helvetica", "bold");
// doc.setFontSize(13);          // slightly larger for emphasis
// doc.setTextColor(0, 0, 0); 
//     doc.text("Job Card Details", 15, currentY);
//     currentY += 5; // Space after subtitle for the table

//     const jobDetails = [
//       ["Client Name", job.ClientName, "Job Name", job.JobName],
//       ["Order No / PO No", job.OrderNo, "Job Size", job.JobSize],
//       ["Paper Details", job.PaperDetails, "Delivery Date", job.DeliveryDate],
//       ["Job Date", job.JobDate, "Processes", Object.keys(job.Processes)
//         .filter(key => isNaN(key))
//         .join(", ")],
//     ];
// autoTable(doc, {
//   startY: currentY,
//   body: jobDetails,
//   theme: "grid",
//   styles: {
//     fontSize: 9,
//     cellPadding: 2,
//     lineWidth: 0.3,              // ✅ consistent border thickness
//     lineColor: [0, 0, 0],        // ✅ uniform black lines
//     halign: "left",
//     valign: "middle",
//     overflow: "linebreak",
//     whiteSpace: "pre-line",
//   },
//   headStyles: {
//     fillColor: [240, 240, 240],
//     textColor: [0, 0, 0],
//     lineColor: [0, 0, 0],        // ✅ black border in header
//     lineWidth: 0.3,              // ✅ same border thickness
//   },
//   bodyStyles: {
//     lineColor: [0, 0, 0],        // ✅ black borders in body
//     lineWidth: 0.3,              // ✅ consistent thickness
//   },
//   columnStyles: {
//     0: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
//     1: { cellWidth: 45 },
//     2: { fontStyle: "bold", textColor: [0, 0, 0], fontSize: 10 },
//     3: {
//       cellWidth: 65,
//       overflow: "linebreak",
//       whiteSpace: "pre-line",
//       minCellHeight: 10,
//     },
//   },
//   tableWidth: "wrap",
//   margin: { left: 15, right: 15 },

//   didParseCell: (data) => {
//     if (data.section === "body") {
//       if (data.column.index === 0 || data.column.index === 2) {
//         data.cell.styles.fontStyle = "bold";
//         data.cell.styles.textColor = [0, 0, 0]; // pure black for labels
//       } else {
//         data.cell.styles.fontStyle = "normal";
//         data.cell.styles.textColor = [30, 30, 30]; // ✅ same pure black (no lighter gray)
//       }
//     }
//   },

//   pageBreak: "avoid",
//   tableLineWidth: 0.3,          // ✅ ensures outer border matches inner borders
//   tableLineColor: [0, 0, 0],    // ✅ uniform border color everywhere
// });

 

//     const finalYForFooter = doc.lastAutoTable.finalY + 10;

//     // ✅ Center Footer Note
//     doc.setFont("helvetica", "italic");
//     doc.setFontSize(8);
//     doc.text(" Indas Printing Chatbot", 190, finalYForFooter + 10, { align: "right" }); // Align text to the right

//     doc.save("JobCard.pdf");
//   };

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input };
//     setMessages(prev => [...prev, userMessage]);
//     const messageText = input.trim();
//     setInput("");

//     // ------------------------
//     // 🟢 CREATE JOB CARD FLOW
//     // ------------------------
//      // 🟢 CREATE JOB CARD FLOW
// // ------------------------
// // 🟢 CREATE JOB CARD FLOW
// // ------------------------
// if (jobContext.stage === "awaitingCreateDetails") {
//   try {
//     const parts = messageText.split(",");
//     const storedUser = JSON.parse(localStorage.getItem("user")) || {};

//     const tempJob = {
//       ClientName: parts[0].trim(),
//       JobName: parts[1].trim(),
//       OrderNo: parts[2].trim(),
//       PaperDetails: parts[3].trim(),
//       JobSize: parts[4].trim(),
//       Processes: parts
//         .slice(5)
//         .join(" ")
//         .split(/[\s,&]+/)
//         .filter(p => p.trim() !== "")
//         .map(p => p.trim()),

//       JobDate: new Date().toISOString().split("T")[0],
//       DeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
//         .toISOString()
//         .split("T")[0],
//       UserId: storedUser.id || storedUser.userId || 1,
//     };

//     // ✅ Set process status
//     tempJob.Processes.forEach(p => (tempJob.Processes[p] = "Pending"));

//     setJobContext({ stage: "confirmCreate", tempJob });

//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Here is your Job Card Preview:\n\nClient Name: ${tempJob.ClientName}\nJob Name: ${tempJob.JobName}\nJob Date: ${tempJob.JobDate}\nOrder No / PO No: ${tempJob.OrderNo}\nPaper Details: ${tempJob.PaperDetails}\nJob Size: ${tempJob.JobSize}\nDelivery Date: ${tempJob.DeliveryDate}\nProcesses: ${Object.entries(
//           tempJob.Processes
//         )
//           .map(([k, v]) => `${k}: ${v}`)
//           .join(", ")}\n\nType "Confirm" to generate PDF, "Cancel" to restart, or "Edit" to change details.`,
//       },
//     ]);
//   } catch {
//     setMessages(prev => [
//       ...prev,
//       { sender: "bot", text: "❌ Invalid format. Please follow the example correctly." },
//     ]);
//   }
//   scrollToBottom();
//   return;
// }

// // 🟡 CONFIRM / CANCEL / EDIT STAGE
// if (jobContext.stage === "confirmCreate") {
//   const normalizedInput = messageText.trim().toLowerCase();
//   const confirmKeywords = ["confirm", "yes", "ok", "okay", "haan", "ha", "done", "sure"];
//   const cancelKeywords = ["cancel", "no", "not now", "nahi"];
//   const editKeywords = ["edit", "change", "modify", "update"];

//   // ✅ EDIT OPTION
//   if (editKeywords.includes(normalizedInput)) {
//     setJobContext({ stage: "editing", tempJob: jobContext.tempJob });
//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Please re-enter the details in this format:\nClient Name, Job Name, Order No, Paper Details, Job Size, Processes\n\nExample:\nIndas Printing, Visiting Card, ORD-45, Matte 250 GSM, A5, Printing&Cutting`,
//       },
//     ]);
//     scrollToBottom();
//     return;
//   }

//   // ✅ CONFIRM OPTION
//   if (confirmKeywords.includes(normalizedInput)) {
//     try {
//       const res = await axios.post(
//         "http://localhost:5062/api/job/create",
//         jobContext.tempJob,
//         { headers: { "Content-Type": "application/json" } }
//       );

//       if (res.status === 200 || res.status === 201) {
//         generatePDF(jobContext.tempJob);

//         const linkHTML = `<a id='downloadLink' href='#' style='color:blue; text-decoration:underline;'>Click here to download your Job Card PDF.</a>`;

//         setMessages(prev => [
//           ...prev,
//           {
//             sender: "bot",
//             text: `✅ PDF generated successfully and Job Card added to our system!<br/>${linkHTML}`,
//           },
//         ]);

//         setTimeout(() => {
//           const link = document.getElementById("downloadLink");
//           if (link) {
//             link.addEventListener("click", e => {
//               e.preventDefault();
//               generatePDF(jobContext.tempJob);
//             });
//           }
//         }, 500);
//       } else {
//         setMessages(prev => [
//           ...prev,
//           { sender: "bot", text: "⚠️ Failed to save Job Card (Server error)." },
//         ]);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessages(prev => [
//         ...prev,
//         { sender: "bot", text: "❌ Error connecting to backend." },
//       ]);
//     }

//     setJobContext({ stage: null, tempJob: {} });
//   }

//   // ❌ CANCEL OPTION
//   else if (cancelKeywords.includes(normalizedInput)) {
//     setJobContext({ stage: null, tempJob: {} });
//     setMessages(prev => [
//       ...prev,
//       { sender: "bot", text: "Job creation canceled. Start over." },
//     ]);
//   }

//   scrollToBottom();
//   return;
// }

// // 🟠 EDITING STAGE
// if (jobContext.stage === "editing") {
//   try {
//     const parts = messageText.split(",");
//     const tempJob = { ...jobContext.tempJob };

//     tempJob.ClientName = parts[0]?.trim() || tempJob.ClientName;
//     tempJob.JobName = parts[1]?.trim() || tempJob.JobName;
//     tempJob.OrderNo = parts[2]?.trim() || tempJob.OrderNo;
//     tempJob.PaperDetails = parts[3]?.trim() || tempJob.PaperDetails;
//     tempJob.JobSize = parts[4]?.trim() || tempJob.JobSize;
//     tempJob.Processes = parts
//       .slice(5)
//       .join(" ")
//       .split(/[\s,&]+/)
//       .filter(p => p.trim() !== "")
//       .map(p => p.trim());

//     tempJob.Processes.forEach(p => (tempJob.Processes[p] = "Pending"));

//     setJobContext({ stage: "confirmCreate", tempJob });
//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `✅ Details updated!\n\nClient Name: ${tempJob.ClientName}\nJob Name: ${tempJob.JobName}\nOrder No / PO No: ${tempJob.OrderNo}\nPaper Details: ${tempJob.PaperDetails}\nJob Size: ${tempJob.JobSize}\nProcesses: ${Object.entries(tempJob.Processes)
//           .map(([k, v]) => `${k}: ${v}`)
//           .join(", ")}\n\nType "Confirm" to generate PDF or "Cancel" to restart.`,
//       },
//     ]);
//   } catch {
//     setMessages(prev => [
//       ...prev,
//       { sender: "bot", text: "❌ Failed to update details. Please recheck format." },
//     ]);
//   }
//   scrollToBottom();
//   return;
// }

// // 🟣 START NEW JOB
// if (
//   messageText.toLowerCase().includes("create job card") ||
//   messageText.toLowerCase().includes("job card banao") ||
//   messageText.toLowerCase().includes("new job") ||
//   messageText.toLowerCase().includes("job bnao")
// ) {
//   setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
//   setMessages(prev => [
//     ...prev,
//     {
//       sender: "bot",
//       text: `Great! To create a Job Card, please provide all details in one message, comma-separated:\n- Client Name\n- Job Name\n- Order No / PO No\n- Paper Details\n- Job Size\n- Processes (e.g., Printing&Binding&Lamination&Cutting&Packaging)`,
//     },
//   ]);
//   scrollToBottom();
//   return;
// }


//     // ------------------------
//     // 🟢 VIEW REPORT
//     // ------------------------
//      if (messageText.toLowerCase().includes("view report")||
//      messageText.toLowerCase().includes("report dikhana") ||
//    messageText.toLowerCase().includes("report dikhao")
//     ) {
//       try {
//         const storedUser = JSON.parse(localStorage.getItem("user")) || {};
//     const userId = storedUser.id || storedUser.userId || 1;

//     const res = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
//         const jobList = res.data || [];
//         setJobs(jobList);
       
//         if (jobList.length === 0) {
//   setMessages(prev => [
//     ...prev,
//     { sender: "bot", text: "You don’t have any job cards yet. Please create a new job card to view reports." }
//   ]);
//   scrollToBottom();
//   return;
// }

//         const total = jobList.length;
//         const completed = jobList.filter(j =>
//           Object.values(j.processes || {}).every(p => p === "Completed")
//         ).length;
//         const pending = total - completed;

//         // ✅ Store data for table rendering
//         setReportData({ total, completed, pending, jobList });

//         setMessages(prev => [
//           ...prev,
//           { sender: "bot", text: "Reports Summary generated successfully!" }
//         ]);
//       } catch {
//         setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch reports." }]);
//       }
//       scrollToBottom();
//       return;
//     }
//     // ------------------------
//     // 🟢 UPDATE STATUS
//     // ------------------------
//     // ------------------------
// // 🟢 UPDATE STATUS
// // ------------------------
//  if (messageText.toLowerCase().includes("update status")||
//  messageText.toLowerCase().includes("status update karo") ||
//   messageText.toLowerCase().includes("status badlo")) {
//       setJobContext({ stage: "awaitingJobName" });
//       setMessages(prev => [
//         ...prev,
//         { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" }
//       ]);
//       scrollToBottom();
//       return;
//     }

//     if (jobContext.stage === "awaitingJobName") {
//       const jobName = messageText.trim();
//       try {
//         const storedUser = JSON.parse(localStorage.getItem("user")) || {};
// const userId = storedUser.id || storedUser.userId || 1;
// const jobRes = await axios.get(`http://localhost:5062/api/job/reports?userId=${userId}`);
//         const foundJob = jobRes.data.find(
//           (j) => j.jobName.toLowerCase() === jobName.toLowerCase()
//         );

//         if (!foundJob) {
//           setMessages(prev => [
//             ...prev,
//             { sender: "bot", text: "Job not found. Please check the Job Name." }
//           ]);
//           setJobContext({ stage: null });
//           scrollToBottom();
//           return;
//         }

//         // ✅ FIXED: Clean readable status
//        let processesData = foundJob.processes;
//     if (typeof processesData === "string") {
//       try {
//         const arr = JSON.parse(processesData);
//         // ✅ If it's an array like ["Printing","Binding"], make all Pending
//         if (Array.isArray(arr)) {
//           processesData = {};
//           arr.forEach(p => (processesData[p.trim()] = "Pending"));
//         } else {
//           processesData = arr;
//         }
//       } catch {
//         processesData = {};
//       }
//     }

//         const allStatuses = Object.entries(processesData || {})
//       .map(([p, s]) => `${p}: ${s}`)
//       .join(", ");

//     foundJob.processes = processesData;

//     setJobContext({ stage: "awaitingProcessUpdate", tempJob: foundJob });
//     setMessages(prev => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Current status for ${foundJob.jobName}: ${allStatuses}.\nPlease type the processes that are now completed, separated by commas (e.g., Printing, Binding, Lamination, Cutting, Packaging). To cancel, type "Cancel."`
//       }
//     ]);
//   } catch {
//     setMessages(prev => [...prev, { sender: "bot", text: "Failed to fetch job details." }]);
//   }
//   scrollToBottom();
//   return;
// }

//     if (jobContext.stage === "awaitingProcessUpdate") {
//       if (messageText.toLowerCase() === "cancel") {
//         setMessages(prev => [...prev, { sender: "bot", text: "Update canceled." }]);
//         setJobContext({ stage: null, tempJob: {} });
//         scrollToBottom();
//         return;
//       }

//       const completedProcesses = messageText.split(",").map((p) => p.trim());
//       const updatedJob = { ...jobContext.tempJob };

//       for (const process of completedProcesses) {
//         if (updatedJob.processes[process]) {
//           updatedJob.processes[process] = "Completed";
//         }
//       }

//       try {
//         await axios.put(`http://localhost:5062/api/job/update/${updatedJob.id}`, completedProcesses);

//         setMessages(prev => [
//           ...prev,
//           {
//             sender: "bot",
//             text: `✅ Status updated successfully for ${updatedJob.jobName}: ${completedProcesses.join(", ")} completed.`
//           }
//         ]);
//       } catch {
//         setMessages(prev => [...prev, { sender: "bot", text: "Failed to update job status." }]);
//       }

//       setJobContext({ stage: null, tempJob: {} });
//       scrollToBottom();
//       return;
//     }

//     // ------------------------
//     // 🟢 DEFAULT CHAT RESPONSE
//     // ------------------------
//     // 🟢 DEFAULT CHAT RESPONSE (with auto understanding)
// try {
//   const res = await axios.post("http://localhost:5062/api/job/chat", {
//     userMessage: messageText,
//   });

//   const aiResponse = res.data.trim().toLowerCase();

//   if (aiResponse.includes("create job card")) {
//     setJobContext({ stage: "awaitingCreateDetails", tempJob: {} });
//     setMessages((prev) => [
//       ...prev,
//       {
//         sender: "bot",
//         text: `Great! To create a Job Card, please provide all details in one message, comma-separated:
// - Client Name
// - Job Name
// - Order No / PO No
// - Paper Details
// - Job Size
// - Processes (e.g., Printing&Binding&Lamination)`,
//       },
//     ]);
//   } else if (aiResponse.includes("update status")) {
//     setJobContext({ stage: "awaitingJobName" });
//     setMessages((prev) => [
//       ...prev,
//       { sender: "bot", text: "Which Job would you like to update? Please type the Job Name:" },
//     ]);
//   } else if (aiResponse.includes("view report")) {
//     const reportRes = await axios.get("http://localhost:5062/api/job/reports");
//     const jobList = reportRes.data || [];
//     const total = jobList.length;
//     const completed = jobList.filter(j =>
//       Object.values(j.processes || {}).every(p => p === "Completed")
//     ).length;
//     const pending = total - completed;
//     setReportData({ total, completed, pending, jobList });

//     setMessages(prev => [
//       ...prev,
//       { sender: "bot", text: "Reports Summary generated successfully!" },
//     ]);
//   } else {
//     setMessages(prev => [...prev, { sender: "bot", text: res.data }]);
//   }
// } catch {
//   setMessages(prev => [...prev, { sender: "bot", text: "Error contacting AI." }]);
// }


//     scrollToBottom();
//   };

//   const startVoice = () => {
//     if (!("webkitSpeechRecognition" in window)) {
//       alert("Voice recognition not supported in this browser.");
//       return;
//     }
//     const recognition = new window.webkitSpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;

//     recognition.onstart = () => {
//       setMessages(prev => [...prev, { sender: "bot", text: "Listening..." }]);
//     };

//     recognition.onresult = event => {
//       const transcript = event.results[0][0].transcript;
//       setInput(transcript);
//       setTimeout(sendMessage, 100);
//     };

//     recognition.onerror = () => {
//       setMessages(prev => [...prev, { sender: "bot", text: "Could not understand your voice." }]);
//     };

//     recognition.start();
//   };

// return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-2 sm:p-4">
//       <div className="max-w-full sm:max-w-xl mx-auto w-full flex flex-col h-full bg-[#F8FFFF] rounded-2xl shadow-lg border border-[#81D8D0]/50 overflow-hidden">
        
//         {/* Header */}
//         <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-[#00796B] py-4 sm:py-6 border-b border-[#81D8D0]/40 tracking-wide">
//           Indas Printing Chatbot
//         </h1>

//         {/* Chat Area */}
//         <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3 bg-gradient-to-b from-[#F8FFFF] to-[#CFFAF7]">
//           {messages.map((m, idx) => (
//             <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
//               <div
//                 className={`px-3 sm:px-4 py-2 sm:py-3 rounded-2xl max-w-[80%] break-words shadow-sm text-sm sm:text-base ${
//                   m.sender === "user"
//                     ? "bg-[#00A693] text-white rounded-br-none"
//                     : "bg-[#81D8D0] text-[#004D40] rounded-bl-none border border-[#00CCCC]/50"
//                 }`}
//               >
//                 <div dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, "<br/>") }} />

//                 {/* Report Table */}
//                 {m.sender === "bot" && m.text.includes("Reports Summary") && reportData && (
//                   <div className="mt-4 bg-white rounded-2xl shadow-md border border-[#81D8D0]/60 p-3 sm:p-4">
//                     <h3 className="font-semibold text-[#00695C] text-lg mb-3 text-center">
//                       📊 Reports Summary
//                     </h3>

//                     <div className="text-xs sm:text-sm text-gray-700 mb-3 text-center space-x-2">
//                       <span className="inline-block bg-[#CFFAF7] text-[#00695C] px-2 sm:px-3 py-1 rounded-full">
//                         Total: <b>{reportData.total}</b>
//                       </span>
//                       <span className="inline-block bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full">
//                         Completed: <b>{reportData.completed}</b>
//                       </span>
//                       <span className="inline-block bg-amber-100 text-amber-800 px-2 sm:px-3 py-1 rounded-full">
//                         Pending: <b>{reportData.pending}</b>
//                       </span>
//                     </div>

//                     <div className="overflow-x-auto max-h-64">
//                       <table className="min-w-[600px] w-full text-xs sm:text-sm border border-[#81D8D0]/40 rounded-lg">
//                         <thead className="bg-[#00A693] text-white sticky top-0">
//                           <tr>
//                             <th className="p-3 text-left">Job Name</th>
//                             <th className="p-3 text-left">Client</th>
//                             <th className="p-3 text-left">Job Date</th>
//                             <th className="p-3 text-left">Status</th>
//                             <th className="p-3 text-left">Delivery</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {reportData.jobList.map((j, i) => {
//                             const allCompleted = Object.values(j.processes || {}).every(p => p === "Completed");
//                             const status = allCompleted ? "Completed" : "Pending";
//                             return (
//                               <tr
//                                 key={i}
//                                 className={`${
//                                   i % 2 === 0 ? "bg-[#E0F7F6]" : "bg-white"
//                                 } hover:bg-[#CFFAF7] transition`}
//                               >
//                                 <td className="p-3 border-t border-gray-200 font-medium text-gray-800">{j.jobName}</td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">{j.clientName}</td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">
//                                   {new Date(j.jobDate).toLocaleDateString()}
//                                 </td>
//                                 <td
//                                   className={`p-3 border-t font-semibold ${
//                                     status === "Completed" ? "text-green-600" : "text-amber-600"
//                                   }`}
//                                 >
//                                   {status}
//                                 </td>
//                                 <td className="p-3 border-t border-gray-200 text-gray-600">
//                                   {new Date(j.deliveryDate).toLocaleDateString()}
//                                 </td>
//                               </tr>
//                             );
//                           })}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Area */}
//         <div className="flex items-center p-3 sm:p-5 border-t border-[#81D8D0]/40 bg-[#F8FFFF] gap-2 sm:gap-3 shadow-inner">
//           <input
//             className="flex-1 p-2 sm:p-3 rounded-full border border-[#00CCCC] focus:outline-none focus:ring-2 focus:ring-[#00A693] text-gray-800 text-sm sm:text-base placeholder-gray-400"
//             placeholder="Type a message..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           />
//           <button
//             onClick={startVoice}
//             className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00CCCC] text-white hover:bg-[#00A693] transition shadow"
//           >
//             <FaMicrophone />
//           </button>
//           <button
//             onClick={sendMessage}
//             className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#00A693] text-white hover:bg-[#00796B] transition shadow"
//           >
//             <FaPaperPlane />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
