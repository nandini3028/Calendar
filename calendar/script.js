let dateE = document.querySelector(".date");
let dayE = document.querySelector(".day");
let yearE = document.querySelector(".year");
let monthE = document.querySelector(".month");
   
let now = new Date();

const days = [ "Sunday","Monday" , "Tuesday" , "Wednesday" , "Thursday",
    "Friday" , "Saturday" ];
const months = [ "January" , "February" , "March" , "April" , "May" , "June"
    , "July" , "August" , "September" , "October" , "November" , "December"
];

let date = now.getDate();
let day = now.getDay();
let year = now.getFullYear();
let month = now.getMonth();



dateE.innerHTML = date ;
dayE.innerHTML = days[day] ;
monthE.innerHTML = months[month];
yearE.innerHTML = year;