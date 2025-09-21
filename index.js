// If possible, use const. If not, use let.
let myLeads = []
// myLeads.push("www.epiclead.com")
// myLeads = JSON.stringify(myLeads) // turn array into string
let oldLead = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
const tabBtn = document.getElementById("tab-btn")

//localStorage
//step 1: run below line only
// localStorage.setItem("myName", "Min")
//step 2: comment out above line and run below two lines
// let name = localStorage.getItem("myName")
// console.log(name)
//step 3: comment out above and run below line
// localStorage.clear()

// check that value is not null
if (leadsFromLocalStorage) {
    //clear out local storage, myLeads, and the DOM
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

//listen for clicks on tabBtn.
tabBtn.addEventListener('click', function() {
    //grab the url of the current tab using chrome api
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
    
})

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
        <li>
            <a target='_blank' href='${leads[i]}'>
                ${leads[i]}
            </a>
        </li>
        `
    }
    ulEl.innerHTML = listItems
}

//listen for double clicks on the delete all button
deleteBtn.addEventListener("dblclick", function() {
    console.log("double clicked!")
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = "" // clear out input field
    // save myLeads to localStorage
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
})

// function renderLeads() {
//     let listItems = ""
//     for (let i = 0; i < myLeads.length; i++) {
//         // ulEl.innerHTML += "<li>" + myLeads[i] + "</li>"

//         //2nd method
//         //create element
//         //set text content
//         //append to ul
//         // const li = document.createElement("li")
//         // li.textContent = myLeads[i]
//         // ulEl.append(li)

//         // improve performance with this method by 
//         // manipulating innerhtml only once outside the loop
//         // DOM manipulation comes at a cost
//         //listItems += "<li><a target='_blank' href='" + myLeads[i] + "'>" + myLeads[i] + "</a></li>" //open link in tab

//         //use template strings instead
//         //you can break it into multiple lines with template strings/literals
//         listItems += `
//         <li>
//             <a target='_blank' href='${myLeads[i]}'>
//                 ${myLeads[i]}
//             </a>
//         </li>
//         `
//     }
//     ulEl.innerHTML = listItems
// }