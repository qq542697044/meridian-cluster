**Meridian G22** — a gauge cluster theme calibrated for the **BMW G22 420i Coupé (iDrive 7)**, forked from [Drake1804's Meridian](https://github.com/Drake1804/meridian-cluster) for the X5 (G05). The phone's map gets most of the screen, speed and revs sit on two glass panels, with range and fuel use under the speed, and oil and water temperature under the revs. Outside temperature and mileage stand on the line at the bottom. The song, the next turn and calls come and go around them.

![Meridian with a route](https://raw.githubusercontent.com/qq542697044/meridian-cluster/main/docs/meridian.jpg)

This fork is calibrated for one car, a G22 420i with the B48 2.0 litre four (184 PS / 135 kW) and iDrive 7. Every version also goes through the upstream test bench, on the Node version the car has.

**New in 0.2.0 — G22 420i edition**

- **G22 420i calibration.** The red zone starts at the owner-confirmed **6,000 rpm** (gauge still ends at 7,000; the 6 and 7 labels and the front edge are red); the **fuel tank defaults to 59 litres**; the cold-oil rev ceiling now rises from 3,500 rpm at 20 °C to the 6,000 rpm redline at 80 °C. The calibration lives in `apps/meridian_cluster/vehicle.js`.
- **The rest of the car data.** B48 2.0 l turbo four, 1,998 cm³, 184 PS / 135 kW at 5,000–6,500 rpm, 300 Nm at 1,350–4,000 rpm, 8-speed Steptronic, 0–100 km/h 7.5 s, top speed 240 km/h, 59 l tank, 5.25 l engine oil, 225/50 R17 98Y XL tyres. Official values are from BMW's 420i Coupé technical data (03/2021); the cold-rev curve and oil/coolant warning bands are engineering calibrations, not BMW specs.
- **Dependencies checked against the target car.** Screenshots show cluster renderer **0.11.0** (Meridian requires ≥ 0.10.0) and Maps on cluster app **0.11.3** (which requires `waze-on-cluster` ≥ 0.19.0; Meridian requires ≥ 0.18.0). No version mismatch was found. The installed GPU renderer **2.1.20** is an extra third-party component, not a Meridian dependency.
- **Phone map setting.** The G22-requested “On while navigating: music until a route starts” option is included; the default remains “On”.
- **Diagnostic logs for the real-car animation issue.** 0.2.0 logs `theme: show welcome|quick|boot`, `theme: welcome/goodbye light sent|ended`, `theme: card open/close requested` and `theme: card morph ...`. On the target car, the card's opening animation and the welcome/goodbye light still need follow-up; the bench passes, and the app log has no renderer refusal. These lines will show whether the app sends the changes and the real display fails to draw them. See the README's “Known on the target car”.
- **Same app id, same settings.** The package remains `meridian_cluster`, so the Store updates the existing Meridian in place; existing settings should survive. If the car starts a fresh install in US units, set the four units and the clock once. Title is now **Meridian G22**; version **0.2.0**.

The upstream history follows; the X5 notes below are kept for reference.

**New in 0.1.15**

- **Fixed: Meridian could stay away until the car rolled.** A parked car says its speed only when that changes. If the first reading failed at the start, BMW's gauges stayed until you drove off. Now Meridian asks again until it has a speed.
- **What a start waited for.** Meridian's page on the central display has a new line, "Last start": how long it took from switching the car on until Meridian was on the cluster, and what the time went to.

**New in 0.1.14**

- **Fixed: the welcome and the goodbye could not be seen in the car.** While a door is open, the cluster takes its screen back for about eight seconds and shows BMW's gauges. No app can draw there then, and both lights played in just those seconds. Now the welcome waits until the doors are shut. If somebody else gets in during it, it starts again.
- **The goodbye comes when you switch the car off**, before you open the door. After it you see the drive in numbers, and Meridian stays until you get out, as before.
- **The welcome plays on when you start the engine**, as long as the car stays in P. It is over at once when you put it in gear or BMW has something new to say.

**New in 0.1.13**

- **A tire that loses air.** A card shows the car from above with all four pressures, how much is missing and what it should be. After seven seconds a small car with the pressure stays on the bottom line. It turns amber from 0.2 bar (3 psi) too little, and red once a fifth is missing.
- **An open door, tailgate or hood.** Parked, a small car on the bottom line shows which one. If you drive like that, a card says it for six seconds, and the small car pulses until it is shut.
- **The volume**, while you turn it: a speaker and a number under the song, and the song's line shows how loud it is.
- **Lanes, and the turn after the next one.** Close to a turn, a strip under the turn card shows the lanes, the right ones in white. If another turn follows right after, a small arrow says so. Both come from the phone, where its maps have them.
- **The next speed limit**, small under the one that counts now, if the car sends it.
- **Minutes until the engine is warm**, beside the snowflake in the rev counter. The number comes after about two minutes of driving, once Meridian has seen how fast the oil warms up.
- **The drive in numbers.** Switch the car off, and for ten seconds you see how far you went and how long it took. Fuel use is there too when it can be told for this drive alone, which mostly means that BMW's trip computer was reset at its start.

**New in 0.1.12**

- **A welcome and a goodbye.** When you get in, a line of light rises in the dark and parts, and its two halves become the edges of the panels. Then the revs sweep, the numbers come, and last the map. It takes about four seconds. Start the engine earlier and it is over at once. When you leave the car, the edges close over the map and sink into a last spark.
- **Meridian comes up when you get in.** Until now BMW's gauges stayed until the ignition was on. Now Meridian takes over about two seconds after you get in, with OFF in the rev counter, and stays through the start. When the car counts as occupied is up to BMW. If you chose certain drive modes for Meridian, it only comes in those.

**New in 0.1.11**

- **Fixed: covers go to their own song.** After a station or song without a cover, the next one could be left without its own. A quick skip could keep the last song's cover, and a station could show the phone's.

**New in 0.1.10**

- **The car's mileage**, next to the outside temperature, in the unit you chose for distances. The car sends whole kilometers, so in miles it can be one off from BMW's own number.
- **Fewer words.** "Range", "Average" and "Outside" are gone: the icons and the units say it.

**New in 0.1.9**

- **Meridian stays when you switch the car off.** Until now BMW's gauges came back at once. Now the map, the music and all numbers stay, with OFF in the rev counter, until you have left the car or the cluster goes dark. When the car counts as left is up to BMW: when you lock it, after some minutes, or as soon as a front door opens, if "Turn off vehicle after opening door" is on in the car's settings.

**New in 0.1.8**

- **The song's cover fills the background** while there is no map: blurred, dimmed, and fading out like the map. From one song to the next the covers blend. A song or station without a cover keeps the black background, and so does a call.
- **Fixed:** after many songs the cover could be the one of an earlier song, or be missing.

**New in 0.1.7**

- **The size of the fuel tank is a setting.** It starts at 83 liters, the tank of the X5 xDrive40i. In a car with another tank, the line under the range was wrong until now.
- **Fixed:** right after the start, the app's page could say for a moment that Maps on cluster is not running.
- **Meridian has a license now:** GPL-3.0-or-later.

**New in 0.1.6**

- **A new app icon.** It is the same mark, larger and with smooth edges.

**New in 0.1.5**

- **The map fades out on every side.** At the top it follows the curve of the cluster's frame, which used to cut it off hard in both corners. The sides and the bottom run out more softly, so no edge of the map shows.

**New in 0.1.4**

- **Fuel use next to the range.** It is the average of the car's trip computer, in mpg or l/100 km.
- **Cruise control's set speed moved up**, to the right of the speed. It used to be where the fuel use is now.

**New in 0.1.3**

- **The phone's map is no longer stretched.** The theme asks the phone for a map in its own size, and CarPlay offers that only after a restart of the head unit (step 5). Until then the small map is shown as large as it is, and the app's page says what to do.
- **Units one by one.** Speed, distance, temperature and fuel use each have a setting of their own. The way to a turn follows the one for distance.
- **Fixed:** the map could go away while the car stood still.

## Install

The car has to be online. You don't need a GitHub account.

1. **Stop any other cluster theme**, in its own app, and turn off its start with the car. Meridian stays off the screen as long as another theme is on it.
2. In the car's settings, set **Instrument cluster > Central display area** to **Map view**.
3. In the Store, open **Sources > Add source**, type `qq542697044/meridian-cluster` and pick **Releases**.
4. Install **Meridian G22** (or update the existing Meridian; the app id is unchanged). The Store brings Maps on cluster and the cluster renderer along if they are missing.
5. **Restart the head unit once, even if nothing asks for it**: **Settings > Restart head unit** in the Store. Connect the phone after that. Only then does CarPlay offer the map in the size of the theme.
6. Open Meridian G22 once. Its page says what works and what is missing.

**Stop theme** on that page gives you BMW's gauges back at once, and the Store removes the app.

The [README](https://github.com/qq542697044/meridian-cluster#readme) explains the page, the settings and what to do when something goes wrong. For another car than the G22 420i, read [Another car](https://github.com/qq542697044/meridian-cluster#another-car) first. Problems go to [Issues](https://github.com/qq542697044/meridian-cluster/issues).

## Source

This repository is the G22 fork's source, under GPL-3.0-or-later. The package holds no BMW code: the head unit adds BMW's part itself. Parts made by others are named in the [NOTICE](https://github.com/qq542697044/meridian-cluster/blob/main/apps/meridian_cluster/NOTICE).
