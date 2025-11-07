let allAirtime = [];
let airtimeId = 0;

function generateAirtime() {
    let myairtimePin = document.getElementById("airtimePin");
    let code = "5";
    for (var i = 0; i < 15; i++) {
        code += Math.ceil(Math.random() * 10);
    }
    myairtimePin.value = code;
}

function savePin() {
    let myairtimePin = document.getElementById("airtimePin");
    if (myairtimePin.value == "") {
        alert("First generate airtime.");
        return;
    }

    let date = new Date().toLocaleDateString();
    let mynetwork = document.getElementById("network");
    let myamount = document.getElementById("amount");
    let mygenerateButton = document.getElementById("generateButton");
    let isused = false;
    let code = "5";
    for (var i = 0; i < 15; i++) {
        code += Math.ceil(Math.random() * 10);
    }
    code = "*" + checkRechargeCode(mynetwork.value) + "*" + code + "#";
    myairtimePin.value = code;
    airtimeDetail = {
        id: ++airtimeId,
        network: mynetwork.value,
        pin: code,
        amount: myamount.value,
        dateCreated: date,
        dateUsed: "Not yet Used",
        status: "Unused",
    };
    allAirtime.push(airtimeDetail);
    // console.log(mynetwork.value, myamount.value, code, date)
    // console.log(allAirtime)
    myairtimePin.value = "";
    displayAllAirtime();
}

function displayAllAirtime() {
    let mydisplayAllAirtime = document.getElementById("displayAllAirtime");
    // if(allAirtime.length == 0){
    //     mydisplayAllAirtime.innerHTML = ""
    //     return
    // }
    console.log(allAirtime);
    mydisplayAllAirtime.innerHTML = `
            <tr>
                    <th>S/N</th>
                    <th>Network Operator</th>
                    <th>Amount</th>
                    <th>Pin</th>
                    <th>Status</th>
                    <th>Date Created</th>
                    <th>Date Used</th>
                    <th>Action</th>
                </tr>
            `;
    allAirtime.map((airtime, index) => {
        mydisplayAllAirtime.innerHTML += `
                <tr>
                        <td>${index + 1}</td>
                        <td>${airtime.network.toUpperCase()}</td>
                        <td>#${airtime.amount}</td>
                        <td>${airtime.pin}</td>
                        <td>${airtime.status}</td>
                        <td>${airtime.dateCreated}</td>
                        <td>${airtime.dateUsed}</td>
                        <td><button onclick="deleteAirtime(${index})" class="btn red">delete</button></td>
                    </tr>
                `;
    });
}

function deleteAirtime(index) {
    allAirtime.splice(index, 1);
    displayAllAirtime();
}

function checkRechargeCode(network) {
    if (network == "9mobile") {
        return "999";
    } else if (network == "mtn") {
        return "555";
    } else if (network == "airtel") {
        return "123";
    } else {
        return "777";
    }
}

function rechargeAirtime() {
    let date = new Date().toLocaleDateString();
    let myrechargePin = document.getElementById("rechargePin");
    if (myrechargePin.value == "") {
        alert("Enter recharge pin.");
        return;
    }
    allAirtime.map((airtime, index) => {
        // console.log(myrechargePin.value, airtime.pin)
        if (airtime.pin == myrechargePin.value) {
            alert("Recharge successful.");
            myrechargePin.value = "";
            airtime.status = "Used";
            airtime.dateUsed = date;
            displayAllAirtime();
        }
    });
}
