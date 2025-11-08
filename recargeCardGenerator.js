let allAirtime = [];
let airtimeId = 0;

function generateAirtime() {
    let myairtimePin = document.getElementById("airtimePin");
    let code = "5";
    code += Math.ceil(Math.random() * 999999999999999);
    myairtimePin.value = code;
}

function savePin() {
    let myairtimePin = document.getElementById("airtimePin");
    if (myairtimePin.value == "") {
        alert("First generate airtime.");
        return;
    }

    let date = new Date().toLocaleDateString();
    let mynetwork = document.getElementById("network").value;
    let myamount = document.getElementById("amount").value;
    
    let rechargeCode = mynetwork == "airtel"? "123": mynetwork == "glo"? "777": mynetwork == "mtn"? "555": "999"
    let code = "*" + rechargeCode + "*" + myairtimePin.value + "#";
    myairtimePin.value = code;
    airtimeDetail = {
        id: ++airtimeId,
        network: mynetwork,
        pin: code,
        amount: myamount,
        dateCreated: date,
        dateUsed: "Not yet Used",
        status: "Unused",
    };
    allAirtime.push(airtimeDetail);``
    myairtimePin.value = "";
    displayAllAirtime();
}

function displayAllAirtime() {
    let mydisplayAllAirtime = document.getElementById("displayAllAirtime");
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

function rechargeAirtime() {
    let date = new Date().toLocaleDateString();
    let myrechargePin = document.getElementById("rechargePin");
    if (myrechargePin.value == "") {
        alert("Enter recharge pin.");
        return;
    }
    allAirtime.map((airtime, index) => {
        if (airtime.pin == myrechargePin.value) {
            alert("Recharge successful.");
            myrechargePin.value = "";
            airtime.status = "Used";
            airtime.dateUsed = date;
            displayAllAirtime();
        }
    });
}
