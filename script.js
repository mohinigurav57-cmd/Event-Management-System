// Controls

const eventForm = document.getElementById('eventForm')

const eventNameControl = document.getElementById('eventName')
const organizerNameControl = document.getElementById('organizerName')
const eventDateControl = document.getElementById('eventDate')
const eventLocationControl = document.getElementById('eventLocation')
const eventPriceControl = document.getElementById('eventPrice')
const eventCategoryControl = document.getElementById('eventCategory')


// Array

let eventArr = [
    {
        eventId: 1,
        eventName: "Web Development Workshop",
        organizerName: "Rahul Patil",
        eventDate: "2026-12-30",
        eventLocation: "Pune",
        eventPrice: 200,
        eventCategory: "Workshop"
    },
    {
        eventId: 2,
        eventName: "Technical Seminar",
        organizerName: "Priya Sharma",
        eventDate: "2027-01-05",
        eventLocation: "Mumbai",
        eventPrice: 150,
        eventCategory: "Seminar"
    }
];


// LocalStorage

if (localStorage.getItem('eventArr')) {
    eventArr = JSON.parse(localStorage.getItem('eventArr'))
}
else {
    localStorage.setItem('eventArr', JSON.stringify(eventArr))
}

// CREATE FUNCTION

function onAdd(ele) {

    ele.preventDefault()

    let Obj = {

        eventId: Date.now(),
        eventName: eventNameControl.value.trim(),
        organizerName: organizerNameControl.value.trim(),
        eventDate: eventDateControl.value,
        eventLocation: eventLocationControl.value.trim(),
        eventPrice: Number(eventPriceControl.value),
        eventCategory: eventCategoryControl.value

    }

    console.log(Obj)

    eventArr.push(Obj)

    localStorage.setItem('eventArr', JSON.stringify(eventArr))

    eventForm.reset()

    alert('Event added successfully!')

    // Display updated event list if Read function is available

    if (typeof createTable === 'function') {
        createTable(eventArr)
    }

}


// Remove Function
function onRemove(ele){
    let getConfirm = confirm('are you sure');

    if(getConfirm){
        let Remove_id = ele.getAttribute('data-id');
        console.log(Remove_id);

      let removeIndex = eventArr.findIndex(t=>{
        return ele.eventId == Remove_id;
    });

    eventArr.splice(removeIndex,1);
    localStorage.setItem('eventArr',JSON.stringify(eventArr))
    createTable(eventArr);
    eventForm.reset();
    Swal.fire({
        title: `Event Information remove successfully!!!`,
        icon: 'success',
        timer: 3000
    })
  }
}


// Submit Event

eventForm.addEventListener('submit', onAdd)