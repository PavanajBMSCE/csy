const exp=[
{number:2,title:'Firewall Configuration Using iptables',file:'Experiment_02_iptables.txt',description:'Firewall rules, packet counters and source filtering.',color:'#5f7c8a'},
{number:3,title:'Network Vulnerability Scanning Using Nessus',file:'Experiment_03_Nessus.txt',description:'Authorized vulnerability assessment workflow.',color:'#ef8b62'},
{number:4,title:'IDS Using Snort and Wireshark',file:'Experiment_04_Snort_Wireshark.txt',description:'ICMP detection, packet capture and analysis.',color:'#008f83'},
{number:5,title:'APT Network Traffic Capture and Forensic Timeline',file:'Experiment_05_APT_Forensics.txt',description:'Local simulation, timeline extraction and alert correlation.',color:'#607d8b'},
{number:6,title:'DoS Simulation Using Slowloris',file:'Experiment_06_Slowloris.txt',description:'Controlled localhost-only HTTP connection test.',color:'#795548'},
{number:7,title:'Python Keyboard Input Logging Demonstration',file:'Experiment_07_Terminal_Input_Demo.txt',description:'Consent-based terminal-only input demonstration.',color:'#388e3c'},
{number:8,title:'Malware Behavioral and Network Analysis',file:'Experiment_08_Malware_Analysis.txt',description:'strace, tcpdump, Wireshark, TShark and safe simulator.',color:'#455a64'},
{number:9,title:'Automated IoT Device Vulnerability Assessment Using Shodan',file:'Experiment_09_Shodan.txt',description:'Shodan API inventory and CSV export for owned assets.',color:'#008577'},
{number:10,title:'SEToolKit — Target-Machine Security Awareness and Detection',file:'Experiment_10_SEToolkit_Awareness.txt',description:'SEToolKit concepts, safe local awareness demo, Meterpreter evidence and Wireshark/TShark analysis.',color:'#5b6abf'}];
const docs=[
['Cyber_Security_Lab_Report.pdf','Consolidated Cyber Security laboratory report','PDF · Main experiment record'],
['LAB_TASK.pdf','Cyber Security laboratory task sheet','PDF · Assignment questions'],
['CSY_Lab_Test_Preparation_Handoff.pdf','CSY lab test preparation handoff','PDF · Required procedure format'],
['CSY_LAB_04_Output_Report.docx','SEToolKit / Meterpreter practical output report','DOCX · Experiment 10 evidence'],
['Exploit_Target_Machine_Using_SETOOLKIT.pdf','Exploit Target Machine Using SEToolkit','PDF · Experiment 10 task/reference'],
['Iptables_Firewall_Lab_Manual.pdf','Iptables Firewall Lab Manual','PDF · Original upload'],
['Iptables_Firewall_Lab_Manual_1.pdf','Iptables Firewall Lab Manual (second upload)','PDF · Duplicate upload retained'],
['Exp4_IDS_using_Snort_and_Wireshark.pdf','Experiment 4 — IDS using Snort & Wireshark','PDF · Experiment manual'],
['Analyzing_packets_in_Wireshark.pdf','Analyzing packets in Wireshark','PDF · Wireshark reference'],
['APT_Network_Forensics_Report.pdf','APT Network Forensics Report','PDF · Experiment 5 evidence'],
['Lab_6_Simulating_a_Denial_of_Service.pdf','Lab 6 — Simulating a Denial of Service','PDF · Experiment 6 reference'],
['Malware_Analysis_Report.pdf','Malware Analysis Report','PDF · Experiment 8 report'],
['Malware_Analysis_Report.docx','Malware Analysis Report (editable)','DOCX · Experiment 8 report'],
['Shodan_Overview_and_Use_Cases.pdf','Shodan Overview and Use Cases','PDF · Experiment 9 reference'],
['Lab_9_Automating_IoT_Device_Scanning_and_Vulnerability_Assessment_using_Shodan.pdf','Lab 9 — IoT Device Scanning using Shodan','PDF · Experiment 9 task']
];
const $=s=>document.querySelector(s);
function card(e){return `<article class="course-card"><div class="course-banner" style="background:${e.color}"><h3>Experiment ${e.number}</h3><small>${e.title}</small></div><div class="course-body"><p>${e.description}</p><div class="card-actions"><button data-read="${e.number}">Open guide ↗</button><a href="experiments/${e.file}" download>Download .txt ↓</a></div></div></article>`}
function renderCards(target,items){$(target).innerHTML=items.map(card).join('')}
renderCards('#homeExperiments',exp.slice(0,3));renderCards('#allExperiments',exp);$('#expCount').textContent=`${exp.length} guides`;
$('#docList').innerHTML=docs.map(d=>`<article class="doc-item"><div class="doc-icon">DOC</div><div><h3>${d[1]}</h3><p>${d[2]}</p></div><a href="docs/${d[0]}" download>Download ↓</a></article>`).join('');
function openExp(n){const e=exp.find(x=>x.number===Number(n));if(!e)return;$('#readerTitle').textContent=`Experiment ${e.number} — ${e.title}`;$('#readerDownload').href=`experiments/${e.file}`;fetch(`experiments/${e.file}`).then(r=>r.text()).then(t=>$('#readerBody').textContent=t).catch(()=>$('#readerBody').textContent='Open the Download .txt link to read this guide.');$('#reader').scrollIntoView({behavior:'smooth',block:'start'})}
document.addEventListener('click',e=>{const nav=e.target.closest('[data-view]');if(nav){show(nav.dataset.view);return}const read=e.target.closest('[data-read]');if(read){openExp(read.dataset.read);return}const open=e.target.closest('[data-open]');if(open){show(open.dataset.open);return}});
function show(v){document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.view===v));$(`#${v}View`).classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}
$('#expSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();const found=exp.filter(x=>(x.title+' '+x.description+' '+x.number).toLowerCase().includes(q));renderCards('#allExperiments',found);$('#expCount').textContent=`${found.length} of ${exp.length} guides`});
$('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('collapsed'));
