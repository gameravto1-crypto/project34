// const fs = require("fs");
//
// //1 Hello World
// fs.writeFile("greet.txt", "Hello, Node.js!", (err) => {
//     if (err) console.log("Error");
//     else console.log("File created");
// });
//
// // 2 Read & Log
// fs.readFile("greet.txt", "utf8", (err, data) => {
//     if (err) console.log("Error");
//     else console.log("Content:", data);
// });
//
// // 3️ Check Existence
// if (fs.existsSync("data.json")) {
//     console.log("data.json exists");
// } else {
//     console.log("data.json does not exist");
// }
//
// // 4️ Append Data
// const time = new Date().toString();
// fs.appendFile("log.txt", time + "\n", (err) => {
//     if (err) console.log("Error");
//     else console.log("Time added to log.txt");
// });
//
// // 5️ Rename File
// fs.rename("old_name.txt", "new_name.txt", (err) => {
//     if (err) console.log("Error renaming");
//     else console.log("File renamed");
// });
//
// // 6️ Delete File
// fs.unlink("temp.txt", (err) => {
//     if (err) console.log("Error deleting");
//     else console.log("File deleted");
// });
//
// // 7️ Create Folder
// fs.mkdir("test_folder", (err) => {
//     if (err) console.log("Error creating folder");
//     else console.log("Folder created");
// });
//
// // 8️ List Files
// fs.readdir(".", (err, files) => {
//     if (err) console.log("Error reading directory");
//     else console.log("Files:", files);
// });
//
// // 9️ Copy File
// fs.copyFile("source.txt", "destination.txt", (err) => {
//     if (err) console.log("Error copying file");
//     else console.log("File copied");
// });
//
// // 10 File Info
// fs.stat("greet.txt", (err, stats) => {
//     if (err) console.log("Error getting info");
//     else {
//         console.log("File size:", stats.size);
//         console.log("Created at:", stats.birthtime);
//     }
// });
//
// // 11 Remove Folder
// fs.rmdir("test_folder", (err) => {
//     if (err) console.log("Error removing folder");
//     else console.log("Folder removed");
// });
//
// // 12 Sync read
// const data = fs.readFileSync("greet.txt", "utf8");
// console.log("Sync read:", data);
//
// // 13 Write JSON
// const obj = {
//     name: "Avto",
//     age: 15,
//     job: "programmer"
// };
//
// fs.writeFile("data.json", JSON.stringify(obj, null, 2), (err) => {
//     if (err) console.log("Error writing JSON");
//     else console.log("JSON saved");
// });
//
// // 14 Read JSON
// fs.readFile("data.json", "utf8", (err, data) => {
//     if (err) console.log("Error reading JSON");
//     else {
//         const parsed = JSON.parse(data);
//         console.log("Name:", parsed.name);
//     }
// });
//
// //15 Recursive Mkdir
// fs.mkdir("logs/2026/march", { recursive: true }, (err) => {
//     if (err) console.log("Error creating folders");
//     else console.log("Nested folders created");
// });
// const fs = require("fs");
// const os = require("os");




// system_info.js
const os = require("os");
const fs = require("fs");
const path = require("path");

// -------------------------
// 16 OS Name + Architecture
console.log("OS Name:", os.platform());
console.log("Architecture:", os.arch());

// -------------------------
// 17 CPU Count
console.log("CPU Count:", os.cpus().length);

// -------------------------
// 18 RAM Info
const totalGB = os.totalmem() / (1024 ** 3);
const freeMB = os.freemem() / (1024 ** 2);
console.log(`Total Memory: ${totalGB.toFixed(2)} GB`);
console.log(`Free Memory: ${freeMB.toFixed(2)} MB`);

// -------------------------
// 19 User Info
const userInfo = os.userInfo();
console.log("Username:", userInfo.username);
console.log("Home Directory:", userInfo.homedir);

// -------------------------
// 20 Network Info
const networkInterfaces = os.networkInterfaces();
for (let iface in networkInterfaces) {
  networkInterfaces[iface].forEach((details) => {
    if (details.family === "IPv4" && !details.internal) {
      console.log("IP Address:", details.address);
    }
  });
}
console.log("Hostname:", os.hostname());

// -------------------------
// 21 Temp Directory
console.log("Temp Directory:", os.tmpdir());

// -------------------------
// 22 System Report
const report = `
    OS: ${os.platform()}
    Architecture: ${os.arch()}
    CPU Count: ${os.cpus().length}
    Total RAM: ${totalGB.toFixed(2)} GB
    Free RAM: ${freeMB.toFixed(2)} MB
        `;
fs.writeFileSync("system_report.txt", report);
console.log("System report saved to system_report.txt");

// -------------------------
// 23 Memory Warning
const freePercent = (os.freemem() / os.totalmem()) * 100;
if (freePercent < 10) {
  fs.writeFileSync("warning.txt", "Low memory!");
  console.log("Warning: Low memory! File warning.txt created.");
} else {
  console.log("Memory OK");
}

// -------------------------
// 24 File Filter (.js files)
console.log("JS Files in current folder:");
fs.readdirSync(".").forEach((file) => {
  if (file.endsWith(".js")) {
    console.log("-", file);
  }
});

// -------------------------
// 25 Batch Create + Rename (.txt → .md)
for (let i = 1; i <= 5; i++) {
  fs.writeFileSync(`file${i}.txt`, "Hello");
}
for (let i = 1; i <= 5; i++) {
  fs.renameSync(`file${i}.txt`, `file${i}.md`);
}
console.log("5 files created and renamed to .md");