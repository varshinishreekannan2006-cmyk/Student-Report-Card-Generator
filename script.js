function generateReport(){

let student={
name:document.getElementById("name").value,
roll:document.getElementById("roll").value,
marks:[
Number(document.getElementById("sub1").value),
Number(document.getElementById("sub2").value),
Number(document.getElementById("sub3").value),
Number(document.getElementById("sub4").value),
Number(document.getElementById("sub5").value)
]
};

if (
    student.name === "" ||
    student.roll === "" ||
    document.getElementById("sub1").value === "" ||
    document.getElementById("sub2").value === "" ||
    document.getElementById("sub3").value === "" ||
    document.getElementById("sub4").value === "" ||
    document.getElementById("sub5").value === ""
) {
    alert("Please fill all fields.");
    return;
}

if (student.marks.some(mark => mark < 0 || mark > 100)) {
    alert("Marks should be between 0 and 100.");
    return;
}

let subjects=["Tamil","English","Maths","Science","Social"];

let total=0;

for(let i=0;i<student.marks.length;i++){
total+=student.marks[i];
}

let percentage=(total/500)*100;

let grade,remarks;

if(percentage>=90){
grade="A+";
remarks="🏆 Excellent";
}
else if(percentage>=80){
grade="A";
remarks="🌟 Very Good";
}
else if(percentage>=70){
grade="B";
remarks="👍 Good";
}
else if(percentage>=60){
grade="C";
remarks="🙂 Average";
}
else if(percentage>=50){
grade="D";
remarks="😊 Needs Improvement";
}
else{
grade="F";
remarks="❌ Fail";
}

let status;

if (percentage >= 50) {
    status = "<span style='color:green;font-weight:bold;'>PASS ✅</span>";
}
else {
    status = "<span style='color:red;font-weight:bold;'>FAIL ❌</span>";
}

let rows="";

for(let i=0;i<subjects.length;i++){
rows+=`
<tr>
<td>${subjects[i]}</td>
<td>${student.marks[i]}</td>
</tr>
`;
}

document.getElementById("result").innerHTML=`

<div style="border:2px solid #0d6efd;padding:20px;border-radius:10px;">

<h2 style="text-align:center;color:#0d6efd;">
📄 Student Report Card
</h2>

<hr>

<p><b>👤 Name :</b> ${student.name}</p>

<p><b>🆔 Roll No :</b> ${student.roll}</p>

<table>

<tr>
<th>Subject</th>
<th>Marks</th>
</tr>

${rows}

</table>

<h3>🏆 Total : ${total}/500</h3>

<h3 style="color:green;">
📊 Percentage : ${percentage.toFixed(2)}%
</h3>

<p><b>Date :</b> ${new Date().toLocaleDateString()}</p>

<h3>Status : ${status}</h3>

<h3 style="color:#0d6efd;">
🎖 Grade : ${grade}
</h3>

<h3>⭐ Remarks : ${remarks}</h3>

<button class="printBtn" onclick="window.print()">🖨 Print Report Card</button>

<button class="printBtn" onclick="downloadPDF()">📄 Download PDF</button>

</div>
`;

localStorage.setItem("studentReport", document.getElementById("result").innerHTML);

}

function downloadPDF() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Student Report Card", 20, 20);

    doc.setFontSize(12);
    doc.text(document.getElementById("result").innerText, 20, 35);

    doc.save("Student_Report_Card.pdf");
}