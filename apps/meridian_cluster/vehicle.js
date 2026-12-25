'use strict';
/* vehicle.js - the one car this build is calibrated for.
 *
 * BMW G22 420i Coupé (iDrive 7 / MGU), B48 2.0 litre turbo four, 8-speed Steptronic.
 * Official data from BMW's technical data sheet (BMW 4er Coupé 420i, 03/2021):
 *   1,998 cm3, 135 kW / 184 PS at 5,000-6,500 rpm, 300 Nm at 1,350-4,000 rpm,
 *   0-100 km/h 7.5 s, top speed 240 km/h, fuel tank 59 l, engine oil 5.25 l,
 *   tyres 225/50 R17 98Y XL, 8-speed Steptronic, 2 doors.
 *   https://newsroom.bmwgroup.com/global/download/21ab690c-2a29-4b77-9c9d-1f6ebc4a092b/20260724092720868-0.pdf
 *
 * The redline on this car is 6,000 rpm (owner-confirmed from the real
 * tachometer). The gauge still runs to 7,000 rpm, with the red zone beginning
 * at 6,000. BMW's official power peak is quoted up to 6,500 rpm; the
 * instrument's red zone is the driver-facing 6,000 rpm limit used here.
 *
 * The cold-oil rev ceiling and the warning colours are calibration choices,
 * not BMW specifications. They are kept here so a later G22 owner can adjust
 * them in one place. The oil/coolant warning bands are the upstream values,
 * which fit the 80-120 C oil and ~95-105 C coolant seen on this B48; the
 * cold-rev curve is scaled from 3,500 rpm at 20 C to the 6,000 rpm redline at
 * 80 C (3,000 rpm floor below 20 C).
 */
const VEHICLE = {
    id: 'g22-420i',
    name: 'BMW G22 420i',
    engine: 'B48 2.0 l turbo I4, 184 PS (135 kW), 300 Nm',
    transmission: '8-speed Steptronic',
    doors: 2,
    powerPs: 184,
    torqueNm: 300,
    zeroTo100: 7.5,
    topSpeedKmh: 240,
    tankL: 59,
    oilCapacityL: 5.25,
    tyre: '225/50 R17 98Y XL',
    redline: 6000,                 // rpm, owner-confirmed on the car
    top: 7000,                     // rpm at the end of the tachometer
    idleRpm: 700,                  // approximate; not used by the rev scale
    oil: { min: -10, warm: 79, high: 122, max: 130, end: 138 },
    water: { min: -10, warm: 72, high: 112, max: 118, end: 124 },
    hot: 103,                      // °C the oil settles at in the warm-up model
    cold: { floor: 3000, at20: 3500, full: 6000, atFull: 80 }
};

module.exports = { VEHICLE };
