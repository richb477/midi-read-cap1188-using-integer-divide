function writeReg (reg: number, val: number) {
    pins.i2cWriteNumber(
    CAP1188_ADDR,
    (reg << 8) | val,
    NumberFormat.UInt16BE,
    false
    )
}
input.onButtonPressed(Button.A, function () {
	
})
input.onButtonPressed(Button.B, function () {
	
})
function readReg (reg: number) {
    pins.i2cWriteNumber(
    CAP1188_ADDR,
    reg,
    NumberFormat.UInt8BE,
    true
    )
    return pins.i2cReadNumber(CAP1188_ADDR, NumberFormat.UInt8BE, false)
}
let bitmask = 0
let CAP1188_ADDR = 0
let raw_touched = 0
let Instrument = 0
let button_pressed = [
0,
0,
0,
0,
0,
0,
0,
0
]
let C_push_notes = [
46,
55,
60,
64,
67
]
let C_pull_notes = [
55,
59,
62,
65,
69
]
let G_push_notes = [
0,
0,
0,
0,
0
]
let G_pull_notes = [
0,
0,
0,
0,
0
]
serial.redirect(
SerialPin.P1,
SerialPin.P15,
BaudRate.BaudRate31250
)
midi.useRawSerial()
midi.channel(1).setInstrument(MidiInstrument.Accordion)
midi.channel(1).setVelocity(61)
pins.digitalWritePin(DigitalPin.P8, 1)
basic.pause(10)
pins.digitalWritePin(DigitalPin.P8, 0)
basic.pause(100)
// Device default address
CAP1188_ADDR = 41
// Set sensitivity to 8x gain (0x4F) - adjust to 0x3F (16x) if tacks feel unresponsive
writeReg(31, 31)
// Link LEDs to touch inputs (useful for debugging on Adafruit breakout)
writeReg(114, 255)
// Link LEDs to touch inputs (useful for debugging on Adafruit breakout)
writeReg(42, 0)
// Link LEDs to touch inputs (useful for debugging on Adafruit breakout)
writeReg(36, 36)
basic.forever(function () {
    for (let index = 0; index <= 7; index++) {
        raw_touched = readReg(3)
        writeReg(0, 0)
        bitmask = 2 ** index
        button_pressed[index] = Math.idiv(raw_touched, bitmask) % 2
        basic.pause(10)
    }
    for (let test_index = 0; test_index <= 7; test_index++) {
        basic.showNumber(button_pressed[test_index])
        basic.showString(".")
    }
    basic.pause(2000)
})
