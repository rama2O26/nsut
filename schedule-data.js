/* RAM&A 2026 — schedule data. This is the ONLY file to edit when the programme is finalised.

   0) scheduleLink: while set, the contributory-talk pop-ups and the Symposium Schedules page show a link to this document instead of the talk lists. Set it to "" to restore the lists.
   1) KEYNOTES: slot 1 = plenary (one id); slots 2 and 3 = keynote talks, a list of 3 ids (null = to be announced). Set each slot to a speaker id from keynoteSpeakers, e.g.  "22-1": "sanjeev-singh"
      (slot "22-1" = Tue 22 Dec, Keynote 1). Name, affiliation, talk title and photo come from keynoteSpeakers.
      A speaker's talk title can be edited in keynoteSpeakers[...].talk (also add .abstract if wanted).

   2) ROOMS: rooms: { "ms1": "Room 101, Block 8", ... }

   3) TALKS: talks["ms1"]["22-pm"] = [ { time: "14:00–14:20", speaker: "Dr. A. Name", affil: "University", title: "Talk title", invited: true, mode: "online"|"offline" (only if different from the session) }, ... ]
      One entry per talk, in order. Block ids: 22-pm, 22-on, 23-am, 23-pm, 23-on, 24-am, 24-pm
      (on = online block, am/pm = offline). Symposium ids: ms1 … ms11 (same order as the Symposiums page).
      Anything left empty shows "to be announced". */
window.RAMA_DATA = {
 "scheduleLink": "https://docs.google.com/document/d/1nVFCuoi9e85eq07zfOMlrAcyMlSINKq9/edit?usp=sharing&ouid=102854789782454627784&rtpof=true&sd=true",
 "symposia": [
  {
   "id": "ms1",
   "no": 1,
   "title": "Advanced Numerical and Data-Driven Methods for Differential Equations",
   "conveners": [
    "Dr. Sachin Sharma"
   ]
  },
  {
   "id": "ms2",
   "no": 2,
   "title": "Algebra, Number theory and Analysis",
   "conveners": [
    "Dr. Rishabh Agnihotri",
    "Dr. Naveen Gupta"
   ]
  },
  {
   "id": "ms3",
   "no": 3,
   "title": "Modeling dynamics and AI-driven approach in Epidemiology, Eco-Epidemiology, and Ecology",
   "conveners": [
    "Dr. Rajanish Kumar Rai"
   ]
  },
  {
   "id": "ms4",
   "no": 4,
   "title": "Probabilistic Modeling, Analytics, and Intelligent Systems",
   "conveners": [
    "Dr. Anupam",
    "Dr. Shruti"
   ]
  },
  {
   "id": "ms5",
   "no": 5,
   "title": "Shock Waves, Vibrations and Numerical Methods: Mathematical and Engineering Perspectives",
   "conveners": [
    "Dr. Deepika Singh",
    "Dr. Rashmi Rani"
   ]
  },
  {
   "id": "ms6",
   "no": 6,
   "title": "Frontiers in Operator Theory and Functional Analysis",
   "conveners": [
    "Dr. Bhawna Gupta",
    "Dr. Shivam Kumar Singh"
   ]
  },
  {
   "id": "ms7",
   "no": 7,
   "title": "Information Security and Emerging Technologies: Mathematical Models, Cryptography, and AI-Driven Defence",
   "conveners": [
    "Dr. Ankur Gupta",
    "Dr. Rashmi Chaudhry"
   ]
  },
  {
   "id": "ms8",
   "no": 8,
   "title": "Universal Flows: Accelerating Cosmological and Multiphase CFD with Artificial Intelligence",
   "conveners": [
    "Dr. Sumit Malik",
    "Dr. Shaily Tyagi"
   ]
  },
  {
   "id": "ms9",
   "no": 9,
   "title": "Optimization theory and its applications in science & engineering",
   "conveners": [
    "Dr. Bharti Sharma",
    "Dr. Arvind Kumar",
    "Dr. Manisha Malik"
   ]
  },
  {
   "id": "ms10",
   "no": 10,
   "title": "Fractional Dynamics, Special Functions, and Advanced Computational Methods in Mathematical Modeling",
   "conveners": [
    "Dr. Shubham Jaiswal",
    "Dr. Shyamsunder"
   ]
  },
  {
   "id": "ms11",
   "no": 11,
   "title": "Multiscale Nonlinear Dynamics: Fractional, Fractal, and Magnetic Models in Computational Mathematics",
   "conveners": [
    "Dr. Madhukant Sharma",
    "Dr. Sharad Dwivedi",
   "Dr. Saurabh Kumar Katiyar"
   ]
  }
 ],
 "blocks": {
  "22-pm": {
   "day": "22",
   "date": "Tue 22 Dec",
   "start": "14:00",
   "end": "16:00",
   "n": 6,
   "mode": "offline"
  },
  "22-on": {
   "day": "22",
   "date": "Tue 22 Dec",
   "start": "16:15",
   "end": "18:15",
   "n": 6,
   "mode": "online"
  },
  "23-am": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "09:30",
   "end": "11:15",
   "n": 5,
   "mode": "offline"
  },
  "23-pm": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "14:00",
   "end": "16:00",
   "n": 6,
   "mode": "offline"
  },
  "23-on": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "16:15",
   "end": "18:15",
   "n": 6,
   "mode": "online"
  },
  "24-am": {
   "day": "24",
   "date": "Thu 24 Dec",
   "start": "09:30",
   "end": "11:15",
   "n": 5,
   "mode": "offline"
  },
  "24-pm": {
   "day": "24",
   "date": "Thu 24 Dec",
   "start": "14:00",
   "end": "15:30",
   "n": 5,
   "mode": "offline"
  }
 },
 "keynoteSlots": {
  "22-1": "tanvi-jain",
  "23-1": "watcharaporn-cholamjiak",
  "24-1": "dharmraja",
  "22-2": ["rashmi-bhardwaj", "ranjana-jain", "rajesh-pandey"],
  "22-3": ["sanjeev-singh", "santosh-kumar", null],
  "23-2": ["prof-arvind-yadav", "dr-arshad-khan", {"id": "anuradha-gupta", "online": true}],
  "23-3": ["ram-jiwari", "prasit-cholamjiak", "sanjeev-malik"],
  "24-2": [{"id": "naim-latif-braha", "online": true}, "sushant-ghosh", {"id": "shalini-gupta", "online": true}],
  "24-3": ["ameeya-kumar-nayak", "cp-singh", "muslim-malik"]
 },
 "keynoteTimes": {
  "1": [
   "11:30",
   "12:10"
  ],
  "2": [
   "12:10",
   "12:50"
  ],
  "3": [
   "12:50",
   "13:30"
  ]
 },
 "keynoteSpeakers": {
 "ranjana-jain": {"name":"Prof. Ranjana Jain","affil":"Delhi University","talk":"","photo":"","url":""},
 "tanvi-jain": {"wis":true,"name":"Prof. Tanvi Jain","affil":"ISI Delhi","talk":"","photo":"inv-tanvi-jain.jpg","url":""},
 "dharmraja": {"name":"Prof. S. Dharmraja","affil":"IIT Delhi","talk":"","photo":"dharmraja.jpg","url":""},
 "watcharaporn-cholamjiak": {"wis":true,"name":"Prof. Watcharaporn Cholamjiak","affil":"University of Phayao, Thailand","talk":"","photo":"watcharaporn-cholamjiak.jpg","url":""},
 "naim-latif-braha": {
  "name": "Prof. Naim Latif Braha",
  "affil": "University of Prishtina, Kosovo",
  "talk": "",
  "photo": "naim-latif-braha.jpg",
  "url": "https://www.researchgate.net/profile/Naim-Braha-2"
 },
 "rajesh-pandey": {
  "name": "Prof. Rajesh Kumar Pandey",
  "affil": "IIT (BHU) Varanasi",
  "talk": "",
  "photo": "rajesh-pandey.jpg",
  "url": "https://iitbhu.ac.in/dept/mat/people/rkpandeymat"
 },
 "ram-jiwari": {
  "name": "Prof. Ram Jiwari",
  "affil": "IIT Roorkee",
  "talk": "",
  "photo": "ram-jiwari.jpg",
  "url": "https://iitr.ac.in/Departments/Mathematics%20Department/People/Faculty/100664.html"
 },
 "sanjeev-malik": {
  "name": "Prof. Sanjeev Kumar Malik",
  "affil": "IIT Roorkee",
  "talk": "",
  "photo": "sanjeev-malik.jpg",
  "url": "https://www.iitr.ac.in/~MA/Malikfma"
 },
 "sandeep-kumar-shukla": {
  "name": "Prof. Sandeep Kumar Shukla",
  "affil": "IIIT Hyderabad",
  "talk": "",
  "photo": "sandeep-kumar-shukla.jpg",
  "url": "https://www.iiit.ac.in/faculty/sandeep-kumar-shukla/"
 },
 "sanjeev-singh": {
  "name": "Prof. Sanjeev Singh",
  "affil": "IIT Indore",
  "talk": "",
  "photo": "sanjeev-singh.jpg",
  "url": "https://people.iiti.ac.in/~snjvsngh/"
 },
 "cp-singh": {
  "name": "Prof. C. P. Singh",
  "affil": "DTU",
  "talk": "",
  "photo": "cp-singh.jpg",
  "url": "https://dtu.ac.in/modules/faculty_profile_new/faculty_index.php?uname=cpsingh"
 },
 "anuradha-gupta": {
  "name": "Prof. Anuradha Gupta",
  "affil": "University of Delhi",
  "talk": "",
  "photo": "anuradha-gupta.jpg",
  "url": "https://www.linkedin.com/in/anuradha-gupta-7ab305103/"
 },
 "prof-arvind-yadav": {
  "name": "Prof. Arvind Yadav",
  "affil": "University of Delhi",
  "talk": "",
  "photo": "",
  "url": ""
 },
 "sushant-ghosh": {
  "name": "Prof. Sushant Ghosh",
  "affil": "Jamia Millia Islamia",
  "talk": "",
  "photo": "sushant-ghosh.jpg",
  "url": "https://jmi.ac.in/upload/employeeresume/sghosh2.pdf"
 },
 "ameeya-kumar-nayak": {
  "name": "Prof. Ameeya Kumar Nayak",
  "affil": "IIT Roorkee",
  "talk": "",
  "photo": "ameeya-kumar-nayak.jpg",
  "url": "https://ma.iitr.ac.in/~MA/Ameeya"
 },
 "dr-arshad-khan": {
  "name": "Prof. Arshad Khan",
  "affil": "Jamia Millia Islamia",
  "talk": "",
  "photo": "arshad-khan.jpg",
  "url": ""
 },
 "prasit-cholamjiak": {
  "name": "Prof. Prasit Cholamjiak",
  "affil": "University of Phayao, Thailand",
  "talk": "",
  "photo": "prasit-cholamjiak.jpg",
  "url": ""
 },
 "santosh-kumar": {
  "name": "Prof. Santosh Kumar",
  "affil": "North Eastern Hill University",
  "talk": "",
  "photo": "santosh-kumar.jpg",
  "url": ""
 },
 "rashmi-bhardwaj": {
  "name": "Prof. Rashmi Bhardwaj",
  "affil": "GGSIPU",
  "talk": "",
  "photo": "rashmi-bhardwaj.jpg",
  "url": ""
 },
 "shalini-gupta": {
  "name": "Dr. Shalini Gupta",
  "affil": "Himachal Pradesh University",
  "talk": "",
  "photo": "shalini-gupta.jpg",
  "url": ""
 },
 "muslim-malik": {
  "name": "Prof. Muslim Malik",
  "affil": "IIT Mandi",
  "talk": "",
  "photo": "muslim-malik.jpg",
  "url": ""
 }
}
};
window.RAMA_DATA.rooms = {"ms1": "Room 002/8A", "ms2": "Room 003/8A", "ms3": "Room 102/8A", "ms4": "Room 103/8A", "ms5": "Room 110/8A", "ms6": "Room 206/8A", "ms7": "Room 215/5", "ms8": "Room 216/5", "ms9": "Room 217/5", "ms10": "Room 221/5", "ms11": "Room 222/5"};
window.RAMA_DATA.talks = {
 "ms1": {
  "22-pm": [
   {
    "speaker": "Dr. Akmal Raza",
    "affil": "BIT Mesra Off campus Patna",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Dr. Madhuri Majumder",
    "affil": "Postdoctoral Fellow",
    "invited": true,
    "time": "14:20–14:40"
   },
   {
    "speaker": "Dinesh Yadav",
    "affil": "University of Delhi",
    "title": "Generalized T-RNN: A Numerically Grounded Approach for Efficient and Flexible Text Classification",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Drishti Makhija",
    "affil": "Delhi Technological University",
    "title": "Numerical Study of Singularly Perturbed Convection-Diffusion and Reaction-Diffusion Problems Using Layer-Adapted Meshes",
    "time": "14:50–15:00"
   },
   {
    "speaker": "Harpreet Kaur",
    "affil": "The North Cap university , Gurugram",
    "title": "An improved cubic B-spline differential quadrature method for the numerical solution of the Newell–Whitehead–Segel equation",
    "time": "15:00–15:10"
   },
   {
    "speaker": "Tooba Noor",
    "affil": "Jamia Millia Islamia, New Delhi, India",
    "title": "A New Algorithm Based on Fractal Spline for Solving Lane Emden Equations",
    "time": "15:10–15:20"
   }
  ],
  "22-on": [
   {
    "speaker": "Asish Saini",
    "affil": "Department of Applied Mathematics, Delhi Technological University",
    "title": "Parameter-Uniform Convergence of a Higher Order Compact Hybrid scheme for Coupled Singularly Perturbed Reaction-Diffusion Systems",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Bhuwnesh Nagar",
    "affil": "School of Science and Technology, Vardhman Mahaveer Open University, Kota 324010, India",
    "title": "Stability Analysis with Dual Solution of Graphene-TiO₂-H₂O Hybrid Nanofluid Flow passing through Strectching/Shrinking Surface into Porous Medium",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Karuppasamy M",
    "affil": "Department of Mathematics, Central University of Tamil Nadu, Thiruvarur, India.",
    "title": "Uniform Semigroup Bounds for Finite-Difference Approximations of Convection–Diffusion Operators",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Lina Agrawal",
    "affil": "Department of Mathematics, School of Mathematical Sciences, Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon and SVKM's COE, Shirpur",
    "title": "Results on Generalized Degenerate Laplace- type Integral Transform",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Mohamed Hassan Abdullahi",
    "affil": "Department of Mathematics, Ondokuz Mayıs University, Samsun, Türkiye",
    "title": "Decomposition of Fourth-Order Discrete-Time Linear Time-Varying Systems into First- and Third-Order Subsystems",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Ruby",
    "affil": "IIT Jodhpur",
    "title": "High-Order Spectral Approximation of Non-Smooth Fractional Volterra-Fredholm Integro-Differential Equations",
    "time": "17:05–17:15"
   }
  ],
  "23-am": [
   {
    "speaker": "Dr. Vishakha Jadaun",
    "invited": true,
    "time": "09:30–09:50"
   },
   {
    "speaker": "Dr. Aditi Singh",
    "affil": "Assistant Professor, Department of Mathematics, Raja Balwant Singh College Agra",
    "invited": true,
    "time": "09:50–10:10"
   },
   {
    "speaker": "Khushboo Rajput",
    "affil": "RBS college, Agra, India",
    "title": "A Numerical Framework for time fractional Black–Scholes Equation Based on Crank–Nicolson and Differential Quadrature Methods",
    "time": "10:10–10:20"
   }
  ],
  "23-pm": [
   {
    "speaker": "Dr. Pappu Kumar",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Dr. Jay Kishore Sahani",
    "invited": true,
    "time": "14:20–14:40"
   }
  ],
  "23-on": [
   {
    "speaker": "Dr. Venu Gopal",
    "affil": "Department of Mathematics, Zakir Husain Delhi College, University of Delhi",
    "invited": true,
    "time": "16:15–16:35"
   },
   {
    "speaker": "Sushila Asuram Suthar",
    "affil": "Oriental University, Indore",
    "title": "Computational Techniques for Singularly Perturbed Differential Equations with Turning Point and Discontinuous Source Term:A Systematic Survey(2019-2026)",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Manish Gokani",
    "affil": "Department of Mathematics, Dr. Bhimrao Ambedkar University, Agra",
    "title": "Efficient Numerical Treatment of Coupled Singular Lane-Emden Systems via Chebyshev Collocation",
    "time": "16:45–16:55"
   }
  ]
 },
 "ms2": {
  "22-pm": [
   {
    "speaker": "Sumit Nagpal",
    "affil": "University of Delhi",
    "title": "Introduction to Geometric Function Theory",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Ankit Gupta",
    "affil": "Bharati college, Univ of Delhi",
    "title": "Graded Urysohn Separation for Generalized Topologies: Exact Finite Theory and Alexandrov Structure of M-Normality",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Deepika Kapoor",
    "affil": "SGT Univ",
    "title": "Polynomial contraction on Partial Extended b-metric spaces with application",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Isha Devi",
    "affil": "HP Univ, Shimla",
    "title": "On c-Differential Uniformity of Trace-based Permutation Polynomials over Finite Fields of Characteristic Two",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Kiran Rani",
    "title": "Fractal Functions in Lebesgue Spaces",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Narinder Sharma",
    "affil": "Univ of Jammu",
    "time": "14:50–15:00"
   }
  ],
  "22-on": [
   {
    "speaker": "Hiranya Kishore Dey",
    "affil": "IIT Jammu",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Ananya Tripathi",
    "affil": "Univ of Burdwan, Bengal",
    "title": "Some rigidity results on gradient h-almost Yamabe solitons",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Aanchal",
    "affil": "Banasthali Bidyapith",
    "title": "Some Characterizations of Mexican Hat Wavelet Transform",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Archana Kumari",
    "affil": "JP Univ, Bihar",
    "title": "Local Criteria for joint continuity in Rees quotients of topologically ternary semigroup",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Arkabrata Ghosh",
    "affil": "SRM-AP",
    "title": "A detail analysis of the rank of a certain family of elliptic curves",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Arushi Goyal",
    "affil": "Amity Noida",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Bhitali Kosik",
    "affil": "Tezpur Univ, Assam",
    "title": "A Further Study of Polynomial over Finite Fields",
    "time": "17:15–17:25"
   }
  ],
  "23-am": [
   {
    "speaker": "Harsh Vardhan Singh Chauhan",
    "affil": "Gaya College, Magadh University, Bodhgaya, Bihar",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Abhay Kumar",
    "affil": "HNB, Garhwal",
    "title": "Hyperbolic Tuples of Operators on Hilbert C*-Modules",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Parveen Kumar",
    "affil": "PEC, Chandigarh",
    "title": "Mizoguchi-Takahashi Condensing Mappings via Measure of Noncompactness and Application",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Saba Parween",
    "affil": "Sharda Univ, Noida",
    "title": "Edge Even Graceful Labeling of Tadpole, Pan, and Generalized Spider Graphs",
    "time": "10:00–10:10"
   },
   {
    "speaker": "Shalni",
    "title": "On Graph-Theoretic Constructions of Linear Codes Using Rhotrix Submodules",
    "time": "10:10–10:20"
   },
   {
    "speaker": "Shubham Yadav",
    "affil": "HRI, Prayagraj",
    "title": "Ricci solitons from the perspectives of energy function",
    "time": "10:20–10:30"
   }
  ],
  "23-pm": [
   {
    "speaker": "Dinesh Kumar",
    "affil": "BIT, Mesra, Ranchi",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Vikas Sharma",
    "affil": "AUD, Delhi",
    "title": "Characterizing Additive Maps through Inverse-Type Functional Identities",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Mohd Mazhar Ansari",
    "affil": "Dyalbagh Edu. Insti., Agra",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Aarti",
    "title": "Coefficient Estimates Related To Bi-univalent Functions",
    "time": "14:30–14:40"
   }
  ],
  "23-on": [
   {
    "speaker": "Ramanpreet Kaur",
    "affil": "IMA, Orissa",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Jyotirmay Barman",
    "affil": "Tihu college, Tihu",
    "title": "Necessary and sufficient condition for several new weighted like Fefferman-Stein’s inequalities for the One-sided Hardy-Littlewood Maximal function on a special kind of Morrey like Space",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Liton Karmakar",
    "affil": "NIT, Silchar",
    "title": "Some new -supercongruences modulo the third and fifth powers of a cyclotomic polynomial",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Rekha KP",
    "affil": "Kannur Univ, Kannur, Kerala",
    "title": "Order-Preserving Contractions on Rooted R-Trees: Fixed Point Properties and the Kaprekar Transformation",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Rohit Kumar",
    "affil": "HNB, Garhwal",
    "title": "Recurrence, Rigidity and Strong Hypercyclicity of C0-semigroups",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Simran Bedi",
    "affil": "Univ of Delhi, Delhi",
    "title": "Harmonic Shears with Singular Inner Function Dilatation",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Somabbaa Devi R RA",
    "affil": "CU, Tamilnadu",
    "title": "Lower bound for the Geodesic Complexity of the surface of the Johnson solid J1",
    "time": "17:15–17:25"
   }
  ],
  "24-am": [
   {
    "speaker": "Malkesh Singh",
    "affil": "School of Mathematics, Shri Mata Vaishno Devi University, Katra",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Priyanka Singh",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Sakshi Rani",
    "affil": "Sri Mata Vaishno Devi Univ, Katra",
    "title": "Cut-Point Structure and Connectedness Properties in General Topology",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Madan M Desai",
    "affil": "MSR, Bengaluru",
    "time": "10:00–10:10"
   },
   {
    "speaker": "Dr. Gopal Dutt",
    "affil": "BBAU, Lucknow",
    "time": "10:10–10:20"
   }
  ]
 },
 "ms3": {
  "22-pm": [
   {
    "speaker": "Chandra Shekhar Pant",
    "affil": "Department of Hydro and Renewable Energy, IIT Roorkee.",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Nitu Kumari",
    "affil": "Professor, SMSS, IIT Mandi",
    "invited": true,
    "time": "14:20–14:40"
   },
   {
    "speaker": "Anchal Jaiswal",
    "affil": "Delhi Technological University",
    "title": "A Nonlinear Dynamical model of Human - Environment Interactions",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Riya",
    "affil": "Department of Mathematics, Netaji Subhas University of Technology, New Delhi",
    "title": "Understanding the dynamics of Liver disease and the role of optimized healthcare incentives",
    "time": "14:50–15:00"
   },
   {
    "speaker": "Sanskriti Jain",
    "affil": "University of Lucknow",
    "title": "Prey-Taxis Driven Turing Instability in a Herd-Forming Two-Strain Ecological Network",
    "time": "15:00–15:10"
   },
   {
    "speaker": "Vinita Meena",
    "affil": "Vivekananda Global University, Jaipur",
    "title": "Analysis of Ebola Virus Disease Using Fractional Operator",
    "time": "15:10–15:20"
   }
  ],
  "22-on": [
   {
    "speaker": "Kalyani Pal",
    "affil": "Thapar Institute of Engineering & Technology, Patiala",
    "title": "Diffusion-driven disease dynamics under behavioral and healthcare constraints: a physics-informed neural network approach",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Prince Mor",
    "affil": "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
    "title": "Spatiotemporal Machine Learning for Groundwater-Level Forecasting and Water- Stress Risk Assessment in Punjab",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Tushitaa Narayan Ojha",
    "affil": "University of Delhi",
    "title": "A Novel AI Framework for Lung and Colon Cancer Detection: Analyzing the Efficacy of Ensemble Methods in Histopathological Analysis",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Jasmine Kaur",
    "affil": "Department of Mathematics, Chandigarh University, Punjab",
    "time": "16:45–16:55"
   }
  ],
  "23-am": [
   {
    "speaker": "Saloni Rathee",
    "affil": "K R Mangalam University",
    "title": "A Three-Delay IVGTT Glucose-Insulin Model with Saturating Peripheral Utilization and Delayed Hepatic Suppression",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Ruchi Panwar",
    "affil": "PIET",
    "title": "Trajectory planning using Neural network for a 4-DOF precision-spraying arm along with artificial bee colony approach based path",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Laxman Singh",
    "affil": "Amity University Haryana",
    "title": "Graph-Guided Predictive Scheduling Using Petri Nets to Address Emergency Department Blocking and Waiting",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Mehak Dhiman",
    "affil": "MDSD College , Ambala city",
    "time": "10:00–10:10"
   }
  ]
 },
 "ms4": {
  "22-pm": [
   {
    "speaker": "Dr. Aradhana Narang",
    "affil": "BML Munjal University, Gurugram, India",
    "title": "Static and Dynamic Stability in Role Dependent Continuous Evolutionary Games",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Manisha Rao",
    "affil": "Banasthali vidyapith , jaipur",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Muskaan Saini",
    "affil": "Sardar Vallabhbhai National Institute of Technology (SVNIT Surat)",
    "title": "Cost Optimization for an Unreliable Machine Repair System with Two Retrial Orbits and Controlling arrivals",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Shruti Raturi",
    "affil": "Graphic Era Deemed to be University, Dehradun, Uttarakhand",
    "title": "Reliability Assessment and Critical Event Prioritization of Hydroelectric Power Plants using Fuzzy Fault Tree Analysis",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Manya Singh",
    "affil": "IGDTUW",
    "time": "14:40–14:50"
   }
  ],
  "22-on": [
   {
    "speaker": "Bharti Kunwar",
    "affil": "Govind Vallabh Pant University of Agriculture and Technology",
    "title": "Evidence-Theoretic Reliability Evaluation of Multi-State Phased Mission Systems with Common Bus Performance Sharing and Interacting Failure Mechanisms",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Divyansh Gwari",
    "affil": "Chandigarh University, Mohali, Punjab, India",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Paal Nesan J",
    "affil": "Karunya Institute of Technology and Sciences",
    "title": "AI-Driven Biometric Authentication Through Bayesian Inference and Probability",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Pooja Sankhla",
    "affil": "University Of Delhi",
    "title": "Quantum Cryptography for next- Generation Cybersecurity",
    "time": "16:45–16:55"
   },
   {
    "speaker": "DSK Chakravarthy",
    "affil": "Dr.APJAbdulKalam University, Indore",
    "title": "Gauge symmetry and Percolation bounds for Context Rot, with design principles for attention in AI Systems",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Sandra KS",
    "affil": "Amrita Vishwa Vidyapeetham",
    "title": "Does Class-Conditional Conformal Coverage Hold in Hospitals Under Distribution Shift? A Size-Controlled Study with a Pre-Specified Confirmation Protocol",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Anvi Bansal",
    "affil": "Department of Mathematics, Baba Mastnath University, Rohtak, Haryana, India",
    "title": "Effect of On-Call Repairman Response Delay on Downtime in a Cold-Standby Frying Oil Circulation System",
    "time": "17:15–17:25"
   },
   {
    "speaker": "Ayushee Yadav",
    "affil": "IGDTUW",
    "title": "Which Enhancements Keep a Photo Real? A Controlled Study of Neural Restoration and False Positives in AI-Generated Image Detectors",
    "time": "17:25–17:35"
   }
  ],
  "23-am": [
   {
    "speaker": "Priya",
    "affil": "Central University of Haryana, Mahendergarh Haryana India",
    "title": "Development of Neutrosophic Estimators for Population Mean Using Auxiliary Attribute Information",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Aditi Singhal",
    "affil": "Department of Mathematics & Data Science, Sharda University, Greater Noida, UP-201310, India",
    "title": "EWMA Based Chain Ratio-Type-Exponential Estimators for Efficient Estimation in Time-Scaled Surveys",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Vishal Kumar",
    "affil": "Central University of Haryana",
    "title": "Simulation-Based Performance Evaluation of Neutrosophic Exponential Imputation Estimators under Neutrosophic Ranked Set Sampling",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Siddhant Tiwari",
    "affil": "Dr BR Ambedkar University Delhi, Delhi",
    "title": "A Hybrid Quantum CNN with Quantum-Classical Feature Combination for Blood Cell Classification",
    "time": "10:00–10:10"
   },
   {
    "speaker": "Ranjit Biswal",
    "affil": "Department of Mathematics, SRM Institute of Science and Technology, Delhi-NCR Campus, Ghaziabad, U.P. (INDIA)",
    "title": "An NHPP-Based Software Reliability Growth Model Using a Generalized Lomax Testing-Effort Function",
    "time": "10:10–10:20"
   }
  ],
  "23-pm": [
   {
    "speaker": "Renu Kumari",
    "affil": "Central University of Haryana",
    "title": "Robust Regression-Based Logarithmic Estimators for Efficient Mean Estimation in Ranked Set Sampling",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Aliyu Muhammad Khalid",
    "affil": "Gokul Global University",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Neha Dhankhar",
    "affil": "LSR, DU, Delhi, India",
    "title": "An Integrated Analytical Framework for Employee Attrition Modelling",
    "time": "14:20–14:30"
   }
  ],
  "23-on": [
   {
    "speaker": "Navneet Kaur",
    "affil": "Chandigarh University, Mohali-140413, Punjab, India ; Punjabi University, Patiala-147002, Punjab, India",
    "time": "16:15–16:25"
   },
   {
    "speaker": "S. Sowmiya, Dr. A. Usha",
    "affil": "Research Scholar, Department of Mathematics, PRIST Deemed to be University, Vallam, Thanjavur, Tamil Nadu, India.",
    "title": "Adaptive Fourier Spectral Regularisation for Noise -Robust MRI Reconstruction",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Rachna Sharma",
    "affil": "Department of Applied Mathematics, Delhi Technological University, New Delhi",
    "title": "Tweedie-Loss Gradient Boosting for Zero-Inflated Next-Day Rainfall Prediction over Delhi",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Prashant Kumar",
    "affil": "Dr B R Ambedkar National Institute of Technology Jalandhar",
    "title": "Dual-Brain Adaptive Networks: Efficient Lifelong Learning via Neuron Isolation and Sleep Con solidation",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Poorvi Sharma",
    "affil": "GBPUAT, Pantnagar",
    "title": "Availability analysis of tree-structured multi-state systems incorporating performance sharing and transmission loss",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Pooja Sankhla",
    "affil": "University Of Delhi",
    "title": "Quantum Cryptography for next- Generation Cybersecurity",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Aryan Raosaheb Doule",
    "affil": "Sharda University",
    "time": "17:15–17:25"
   }
  ]
 },
 "ms5": {
  "22-pm": [
   {
    "speaker": "Dr. Amit Tomar",
    "affil": "Bennett University",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Dr. Antim Chauhan",
    "affil": "Bennett University",
    "invited": true,
    "time": "14:20–14:40"
   },
   {
    "speaker": "Ankit Kumar",
    "affil": "Ram Lal Anand College, University of Delhi",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Ankita",
    "affil": "Chandigarh University",
    "time": "14:50–15:00"
   },
   {
    "speaker": "Bhupendra Kumar",
    "affil": "HNB Garhwal University, Srinagar Garhwal Uttarakhand",
    "title": "Free Vibration Analysis of Porous Functionally Graded Sandwich Beams on a Pasternak Elastic Foundation Using Timoshenko Beam Theory",
    "time": "15:00–15:10"
   },
   {
    "speaker": "Deepak Kumar",
    "affil": "University of Delhi",
    "title": "A class of oscillation-free discontinuous Galerkin method for hyperbolic conservation laws",
    "time": "15:10–15:20"
   }
  ],
  "22-on": [
   {
    "speaker": "Nisha",
    "affil": "IMS Engineering College Ghaziabad UP India",
    "title": "Computational Simulation of Suspended Nanoparticle Blood Flow with Permeability Parameter Analysis under Optical Signal Transmission",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Arambam Bickyrose Chanu",
    "affil": "Mizoram Univesity",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Hema Sharma",
    "title": "A Comprehensive Symmetry Study of the (4+1)-dimensional extended Fokas Equation: Optimal Systems and Conservation Laws",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Hemlata",
    "affil": "SRM University , Sonipat (Delhi NCR)",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Divya Rani",
    "affil": "Chandigarh University",
    "title": "Reflection of Plane Waves in an Initially Stressed Nonlocal Thermoelastic Half-Space with Fractional Three-Phase-Lag Heat Conduction",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Sonam Kumari Dhewa",
    "affil": "School of Science and Technology, Vardhman Mahaveer Open University, Kota 324010",
    "title": "Effects of Variable Viscosity and Thermal Conductivity on Heat Transfer and Thermal Radiation in MHD Hybrid Nanofluid Flow with Diverse Particle Shapes",
    "time": "17:05–17:15"
   }
  ],
  "23-am": [
   {
    "speaker": "Jahanvi",
    "affil": "NorthCap University, Gurugram",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Mayuri Rodge",
    "affil": "VNIT Nagpur",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Rachit Rawat",
    "affil": "UPES, Dehradun",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Divya Khapra",
    "affil": "Department of Applied Sciences and Humanities, School of Eng and Tech, VIPS-TC, Delhi",
    "title": "Shock wave structure in carbon dioxide for different equation of state",
    "time": "10:00–10:10"
   }
  ]
 },
 "ms6": {
  "22-pm": [
   {
    "speaker": "Aastha Malhotra Makkar",
    "affil": "Amity University, Noida",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Aarti",
    "affil": "Department of Mathematics, University of Delhi",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Jatin Kumar",
    "affil": "Guru Kashi University, Talwandi Sabo (Bathinda), Punjab",
    "title": "A Note on nth-Power m-Paranormal Operator",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Khalid Muzaffar Rather",
    "affil": "National Institute of Technology Srinagar",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Palika Prabhakar",
    "affil": "Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat",
    "time": "14:50–15:00"
   },
   {
    "speaker": "Parneet Kaur",
    "affil": "Punjab Engineering college (Deemed to be University), Sector 12 Chandigarh",
    "title": "Approximation of set-valued fractal for countable data sets",
    "time": "15:00–15:10"
   }
  ],
  "22-on": [
   {
    "speaker": "Kajal Negi",
    "affil": "Department of Mathematics, University of Delhi",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Thuisem Shadang",
    "affil": "Department of Mathematics, Manipur University",
    "title": "Weighted Composition Operators on Cartan Domains of Type IV via Hua Domains",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Vidya Sagar",
    "affil": "Assistant Professor",
    "time": "16:35–16:45"
   }
  ],
  "23-am": [
   {
    "speaker": "Manu Rohilla",
    "affil": "J.C. Bose University of Science and Technology, YMCA, Faridabad",
    "invited": true,
    "time": "09:30–09:50"
   },
   {
    "speaker": "Ankit Kumar",
    "affil": "Punjab Engineering College, Chandigarh (Deemed to be University)",
    "title": "Invited speaker- Stabilized Virtual Element Method for the Sobolev Equation with Convection",
    "time": "09:50–10:00"
   }
  ]
 },
 "ms7": {
  "22-pm": [
   {
    "speaker": "Namita",
    "affil": "Dyal Singh College (Morning)",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Chhugani Mansi Ashokbhai",
    "affil": "Sardar Vallabhbhai National Institute of Technology",
    "title": "Attendee",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Dhriti",
    "affil": "Indira Gandhi Delhi Technical University For Women",
    "title": "Recent Advances in DNA Cryptography",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Manisha",
    "affil": "Research Scholar in K.R.Mangalam University sohna, Gurugram",
    "title": "Non-Abelian Group-Based Algebraic Cryptography for Cybersecurity and Post-Quantum Security: A Systematic Review of Mathematical Foundations, Constructions, and Cryptanalysis",
    "time": "14:40–14:50"
   }
  ],
  "22-on": [
   {
    "speaker": "Special invitee (to be announced)",
    "invited": true,
    "time": "16:15–16:35"
   },
   {
    "speaker": "Special invitee (to be announced)",
    "invited": true,
    "time": "16:35–16:55"
   },
   {
    "speaker": "Saikishan M",
    "affil": "Indian Institute of Space Science and Technology",
    "title": "Attendee",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Ajay Kumar",
    "affil": "DRDO- Defence Scientific Information & Documentation Centre, Delhi-110054",
    "title": "A Novel Symmetric Phase-Exchange Gate for Depth-Optimal Multipartite GHZ Synthesis and Threshold Quantum Secret Sharing",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Alok",
    "affil": "Shyam Lal College, University of Delhi",
    "title": "Design Quantum Secure Authentication Framework for Forensic Science Using Artificial Intelligence",
    "time": "17:15–17:25"
   }
  ],
  "23-pm": [
   {
    "speaker": "Shivani Dubey",
    "affil": "Vivekananda College, University of Delhi",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Jyoti Yadav",
    "affil": "Central University of Haryana",
    "title": "Attendee",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Harsh Dhanraj Mali",
    "affil": "Sardar Vallabhbhai National Institute of Technology",
    "title": "Attendee",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Shrikant Chaini",
    "affil": "O.P. Jindal University, Raigarh",
    "title": "Enhanced Lattice-Based Public Key Cryptosystem Using the Properties of Derogatory Matrices",
    "time": "14:40–14:50"
   }
  ],
  "23-on": [
   {
    "speaker": "Special invitee (to be announced)",
    "invited": true,
    "time": "16:15–16:35"
   },
   {
    "speaker": "Vipin Yadav",
    "affil": "Phd",
    "title": "Dual Image Optical Cryptosystem in the Fresnel Domain Using EMD and Reed–Solomon Codes for Noise-Resilient Transmission",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Supriya K",
    "affil": "KSOU Mysuru Karnataka",
    "title": "Physics-Informed Predictive Control Optimization for Off-Grid, Solar-Powered Aeroponic Automation in Controlled Environment Agriculture (CEA).",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Shreya Shekhar",
    "affil": "Mata Sundri College for Women, University of Delhi",
    "title": "Information Theory and Password Security: An Analysis of Human-Generated Password",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Pooja Yadav",
    "affil": "University of Delhi",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Hemant Kumar",
    "affil": "The NorthCap University, Gurugram, Haryana",
    "title": "A Deep Learning Approach for Image Recovery from Unequal Modulus Decomposition-Based Optical Encryption",
    "time": "17:15–17:25"
   }
  ]
 },
 "ms8": {
  "22-on": [
   {
    "speaker": "Anuj Kumar Srivastav",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Shashi Kala Meena",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Govind Kumar",
    "affil": "Bennett University",
    "title": "A Novel Laguerre Polynomial-Based Operational Matrix Method for Coupled Fractional Differential Equations",
    "time": "16:35–16:45"
   }
  ],
  "23-am": [
   {
    "speaker": "Dr. Sumit Malik",
    "affil": "Bennett University",
    "invited": true,
    "time": "09:30–09:50"
   },
   {
    "speaker": "Anshu",
    "affil": "Bennett University",
    "title": "Controlled stabilization of unstable rotating drops in extensional forcing",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Shivani Kumari",
    "title": "Constraints on hybrid model of viscous and variable generalized Chaplygin gas",
    "time": "10:00–10:10"
   },
   {
    "speaker": "Nitish Kumar Chaihan",
    "affil": "Bennett University",
    "time": "10:10–10:20"
   },
   {
    "speaker": "Anjali",
    "affil": "Bennett University",
    "title": "A Fractional-Order SHTRI Model for Rumor Dynamics with Social Reinforcement: Analysis and PINN-Based Validation",
    "time": "10:20–10:30"
   }
  ],
  "23-pm": [
   {
    "speaker": "Prof. C. P. Singh",
    "affil": "Delhi Technical University",
    "invited": true,
    "time": "14:00–14:20"
   },
   {
    "speaker": "Dr. Shaily",
    "affil": "Bennett University",
    "invited": true,
    "time": "14:20–14:40"
   },
   {
    "speaker": "Vidhi Tayal",
    "affil": "Bennett University",
    "title": "Constraining f (R, T ) = R + 2λT gravity with a parametrised effective equation of state: MCMC versus Nested Sampling",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Rohit Kumar",
    "affil": "Bennett University",
    "title": "Cosmological Dynamics in Logarithmic Gravity with a Parameterized Deceleration Parameter",
    "time": "14:50–15:00"
   },
   {
    "speaker": "Anirban Mohonta Ayon",
    "title": "Active Galactic Nuclei as Secondary Distance Indicators: Probing Cosmology Beyond the Supernova Redshift Range",
    "time": "15:00–15:10"
   }
  ],
  "23-on": [
   {
    "speaker": "Dr. Prachi Rohit Agrawal",
    "invited": true,
    "mode": "offline",
    "time": "16:15–16:35"
   },
   {
    "speaker": "Simran Tanwar",
    "title": "Constraints on cosmological models in Rastall gravity through parametrization of deceleration parameter",
    "mode": "offline",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Lokesh Chander",
    "title": "Observational Constraints on Power-Law Decaying Vacuum Energy with Adiabatic Particle Creation",
    "mode": "offline",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Rajalaxmi Jena",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Sagar V. Soni",
    "title": "Compact star models in Einstein-Cartan gravity: The Finch-Skea Ansatz with spin-density effects",
    "time": "17:05–17:15"
   }
  ],
  "24-am": [
   {
    "speaker": "Dr. Bhavneet Kaur",
    "invited": true,
    "mode": "online",
    "time": "09:30–09:50"
   }
  ]
 },
 "ms9": {
  "22-pm": [
   {
    "speaker": "Anju",
    "affil": "Delhi Technological University",
    "title": "Interference–Power Trade-off in WSN Routing Using Petri Net Execution",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Dumita",
    "affil": "Research Scholar",
    "title": "Frank-Based Aggregation Operators for Diamond Intuitionistic Fuzzy Information: Theory and Applications to Multi-Criteria Decision-Making",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Jay Paliwal",
    "affil": "Government PG College Manila, District- Almora(Uttarakhand) w",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Pratima Negi",
    "affil": "Ram Lal Anand College, University of Delhi",
    "time": "14:30–14:40"
   }
  ],
  "22-on": [
   {
    "speaker": "Jayashri P",
    "affil": "Research Scholar, Department of Mathematics, School of Advanced Sciences, Vellore Institute of Technology, Chennai, India",
    "title": "An Integrated Sustainable EOQ Model for Fresh Agricultural Products with Eco-Friendly Packaging, Green Investment, Waste-Disposal Costs and Trade Credit",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Lima Pattanaik",
    "affil": "Om Sterling Global University, Hisar,Haryana",
    "title": "A MILP-Based Mathematical Optimization Framework for Energy-Efficient Scheduling in Garment Manufacturing",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Nishi Kumari",
    "affil": "Patna University",
    "title": "A Novel Graph-Based Entropy Measure for Uncertainty Analysis in Complex Graph Systems and Networks",
    "time": "16:35–16:45"
   }
  ],
  "23-am": [
   {
    "speaker": "Rashmi Pawar",
    "affil": "Guru Gobind Singh Indraprastha University",
    "title": "Granular Ball Twin Support Vector Regression: An Application to Stock Market Analysis",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Taniya Mittal",
    "affil": "Department of Mathematics, SRM University",
    "title": "A Novel Software Reliability Growth Model Incorporating a Gumbel Testing-Effort Function and Carrying Cost",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Sauradeepa Raha",
    "affil": "Lady Shri Ram College for Women, Delhi University",
    "title": "Sensitivity Analysis of TOPSIS-Based Stock Rankings with Equal and Variable Weights",
    "time": "09:50–10:00"
   }
  ],
  "23-on": [
   {
    "speaker": "Dr. Scindhiya Laxmi",
    "affil": "Department of Mathematics and Computing, IIT (ISM) Dhanbad",
    "invited": true,
    "time": "16:15–16:35"
   },
   {
    "speaker": "Raveena R",
    "affil": "Vellore Institute of Technology, Chennai",
    "title": "An Integrated Interval-Valued Intuitionistic Fuzzy ELECTRE-VIKOR Approach for Sustainable Pharmaceutical Supplier Selection",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Sonal",
    "affil": "Panipat Institute of Engineering & Technology",
    "title": "A Population Learning Enhanced Jaya Algorithm for Economic Load Dispatch Problem",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Sucheta Nayak",
    "affil": "University of Delhi",
    "title": "A Data-Driven Framework for Financial forecasting: A Methodological Demonstration",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Gautam Singh",
    "affil": "Netaji Subhas University of Technology, New Delhi",
    "title": "A Hybrid Pseudo-Experimental Bayesian Framework for Multi-Response Optimization of Fiber Laser Welding of AA5754 Alloy",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Uday Sharma",
    "affil": "Govt. P.G. College, Manila (Soban Singh Jeena University)",
    "time": "17:15–17:25"
   }
  ]
 },
 "ms10": {
  "23-on": [
   {
    "speaker": "Ms. Pinki Rani",
    "affil": "Department of Mathematics, Gurugram University, Gurugram, Haryana, India",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Ms. Anushikha Kumari",
    "affil": "Electronics and Communication Engineering, Bharati Vidyapeeth's College of Engineering, New Delhi, India",
    "title": "A Lightweight Blockchain Framework for Cross-Domain Security in Smart Cities: Unifying Drones, Autonomous Vehicles, and IoT Sensors",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Mr. Nischay Bharija",
    "affil": "Electronics and Communication Engineering, Bharati Vidyapeeth's College of Engineering, New Delhi, India",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Dr. Shalabh Kumar Mishra",
    "affil": "MMMUT, Gorakhpur",
    "title": "Poster",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Ms. Kshitiz Singh",
    "affil": "National Institute of Technology Agartala",
    "title": "A Novel Entropy-Based Decision-Making Framework for Sustainable WEEE Recycling Using Picture Fuzzy Sets",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Ms. Pratibha Sharma",
    "affil": "National Institute of Technology Hamirpur",
    "title": "Knowledge Mapping of Ultrasound Image Segmentation with Deformable Models: A Network Analysis",
    "time": "17:05–17:15"
   },
   {
    "speaker": "Mr. Vivek Kumar Gupta",
    "affil": "Ph.D Scholar",
    "title": "Generation and Propagation of SH Waves in a Pre-stressed Magnetoelastic Monoclinic Layered Structure Induced by Shearing Stress Discontinuity",
    "time": "17:15–17:25"
   },
   {
    "speaker": "Mr. Vinay",
    "affil": "PhD Research Scholar, Department of Mathematics, Amity School of Applied Sciences, Amity University Haryana",
    "title": "A Petri Net Framework for AI-Driven Healthcare Workflow Safety: Modeling, Simulation, and Cross-Platform Validation",
    "time": "17:25–17:35"
   }
  ],
  "24-am": [
   {
    "speaker": "Ms. Ramanpreet Kaur",
    "affil": "J P University, Chapra Saran Bihar India",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Dr. Shobha Mangal",
    "affil": "JK Lashmipat University (IET), Jaipur",
    "title": "HODIE scheme for a time-fractional regime switching European option pricing model",
    "time": "09:40–09:50"
   },
   {
    "speaker": "Mrs. S Vinitha",
    "affil": "PRIST Deemed to be University Vallam Thanjavur",
    "title": "A Dynamic Temporal Intuitionistic Fuzzy Graph-Based Decision Framework for Uncertainty Quantification and Explainable Artificial Intelligence",
    "time": "09:50–10:00"
   },
   {
    "speaker": "Dr. Meghna",
    "affil": "Ram Lal Anand College, University of Delhi",
    "time": "10:00–10:10"
   },
   {
    "speaker": "Ms. Shweta Lather",
    "affil": "Research Scholar, Department of Mathematics, Chandigarh University, India",
    "title": "Novel Inequalities of Ostrowski Type Involving -Convexity and Modified Atangana-Baleanu Fractional Operators",
    "time": "10:10–10:20"
   }
  ]
 },
 "ms11": {
  "22-pm": [
   {
    "speaker": "Dr. Madhukant Sharma",
    "affil": "DA IICT Gandhinagar",
    "title": "Neutral Fractional Volterra Delay Equations with Weakly Singular Kernel: Analytical and Numerical Study",
    "time": "14:00–14:10"
   },
   {
    "speaker": "Dr. Sharad Dwivedi",
    "affil": "NIT Andhra Pradesh",
    "title": "Depinning of Domain Walls in a Notched Ferromagnetic Nanostrip",
    "time": "14:10–14:20"
   },
   {
    "speaker": "Dr. Saurabh Kumar Katiyar",
    "affil": "NIT Jalandhar",
    "title": "A revisit of fractal theory and fractal interpolation functions",
    "time": "14:20–14:30"
   },
   {
    "speaker": "Dr. Sanjeev Singh",
    "affil": "IIT Indore",
    "title": "Geometric properties of Bessel and regular Coulomb wave functions",
    "time": "14:30–14:40"
   },
   {
    "speaker": "Dr. Brajesh Kumar Jha",
    "affil": "PDEU Gandhinagar",
    "title": "Mathematical Modeling of Calcium Dynamics in Nerve Cells under Linguistic Uncertainty and Memory Effect",
    "time": "14:40–14:50"
   },
   {
    "speaker": "Dr. Pratima Rai",
    "affil": "Delhi University",
    "title": "Numerical Approximation of two-dimensional singularly perturbed parabolic degenerate problems",
    "time": "14:50–15:00"
   }
  ],
  "22-on": [
   {
    "speaker": "Dr. Navneet Lal Sharma",
    "affil": "GSV Vadodara",
    "time": "16:15–16:25"
   },
   {
    "speaker": "Dr. Ram Prasad Yadav",
    "affil": "Bharathi Vidyapeeth's College of Engineering, New Delhi",
    "title": "Numerical Analysis of Singularly Perturbed Problems with Discontinuous Data Using Discontinuous Galerkin Method",
    "time": "16:25–16:35"
   },
   {
    "speaker": "Harichandan Nayak",
    "affil": "NIT Andhra Pradesh",
    "title": "Domain wall dynamics in tetragonal magnetostrictive materials under Rashba, voltage-induced electric fields and nonlinear damping effects",
    "time": "16:35–16:45"
   },
   {
    "speaker": "Sandeep Kumar",
    "time": "16:45–16:55"
   },
   {
    "speaker": "Shaheena Azeez",
    "time": "16:55–17:05"
   },
   {
    "speaker": "Pavjeet Singh",
    "time": "17:05–17:15"
   }
  ],
  "23-am": [
   {
    "speaker": "Manoj Rawal",
    "time": "09:30–09:40"
   },
   {
    "speaker": "Bhawana Chauhan",
    "time": "09:40–09:50"
   }
  ]
 }
};
