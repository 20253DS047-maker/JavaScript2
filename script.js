//Representar en el lado izquierdo una pantalla de television, un boton de apagado que prenda con el boton de encendido del control,
//  uno de volumen que sea del 0-100 y suba de 5 y el de canales que es del 1-20 y suba de 1 en 1
//  y del derecho el control de la tv con los botones de subir y bajar volumen y los de cambiar canal

const power = false;
const volume = 0;
const channel = 1;
const tele = {
    power: false,
    volume,
    channel
}

const powerOn = document.getElementById('btn-power_on');
const powerOff = document.getElementById('btn-power_off');
const volumeUp = document.getElementById('btn-mas_vol');
const volumeDown = document.getElementById('btn-menos_vol');
const channelUp = document.getElementById('btn-mas_channel');
const channelDown = document.getElementById('btn-menos_channel');


const estadoTele = () => {
    if (tele.power){
        power = false;
        console.log('La TV se prendio');
    } else {
        tele.power = true;
        console.log('La TV se apago');
    }
}


const subirVol = () => {
     if (tele.volume >= 0 && tele.volume < 100) {
        tele.volume = tele.volume+ 5;
        console.log('El volumen se subio a ' + tele.volume);
    }
}

const bajarVol = () => {
     if (tele.volume > 0 && tele.volume <= 100) {
        tele.volume = tele.volume - 5;
        console.log('El volumen se bajo a ' + tele.volume);
    }
}

const subirCanal = () => {
 if (tele.channel >= 1 && tele.channel < 20) {
        tele.channel = tele.channel + 1;
        console.log('El canal se subio a ' + tele.channel);
    }
}
const bajarCanal = () => {
 if (tele.channel >= 1 && tele.channel < 20) {
        tele.channel = tele.channel - 1;
        console.log('El canal se bajo a ' + tele.channel);
    }
}


powerOn.addEventListener('click', estadoTele);
powerOff.addEventListener('click', estadoTele);
volumeUp.addEventListener('click', subirVol);
volumeDown.addEventListener('click', bajarVol);
channelUp.addEventListener('click', subirCanal);
channelDown.addEventListener('click', bajarCanal); 