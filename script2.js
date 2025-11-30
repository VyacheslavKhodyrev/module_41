// const wsUri = "wss://echo-ws-service.herokuapp.com/";

const wsUri = "wss://echo.websocket.org/";

const output = document.getElementById("output");
const input = document.getElementById("input");
const btnSend = document.querySelector('.j-btn-send');

let websocket;

function writeToScreen(message) {
    let pre = document.createElement("p");
    pre.style.wordWrap = "break-word";
    pre.innerHTML = message;
    pre.classList.add("sent");
    output.appendChild(pre);  
};

btnSend.addEventListener('click', () => {
    websocket = new WebSocket(wsUri);
    websocket.onmessage = function(evt) {
        writeToScreen(
            '<span style="color: blue;">' + evt.data + '</span>'
        );
    };
    const message = input.value;
    writeToScreen(
        '<span style="color: red;">' + message + '</span> '
    );
    websocket.send(message);
});

const status = document.querySelector('#status');
const mapLink = document.querySelector('#map-link');
const btn = document.querySelector('.j-btn-geo');

const success = (position) => {
  
    const latitude  = position.coords.latitude;
    const longitude = position.coords.longitude;

    mapLink.href = `https://www.openstreetmap.org/#map=18/${latitude}/${longitude}`;
    mapLink.textContent = 'Ссылка на карту';
    mapLink.classList.add("sent", "geo")
    output.appendChild('position', position);
}

btn.addEventListener('click', () => {
    mapLink.href = '';
    mapLink.textContent = '';
    navigator.geolocation.getCurrentPosition(success); 
});

