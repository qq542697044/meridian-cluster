# Meridian G22

A gauge cluster theme calibrated for the **BMW G22 420i Coupé (iDrive 7)**, forked from the Meridian theme for the X5 (G05) by [Drake1804](https://github.com/Drake1804/meridian-cluster). The phone's map gets most of the screen. Speed and revs sit on two glass panels in the lower corners, with range and fuel use under the speed, and oil and water temperature under the revs. Outside temperature and mileage stand on the line at the bottom. The song, the next turn and calls come and go around them.

![Seventeen seconds with Meridian: a line of light rises, parts and becomes the edges of the panels, the numbers and the map come, a short drive, and the light closes again](docs/welcome.webp)

It welcomes you when you have got in and shut the door, and says goodbye when you switch the car off. Then it shows the drive in numbers: how far, how long and, when it can be told, the fuel use.

Some things show only when they matter: a tire that loses air, an open door, the volume while you turn it, the lanes before a turn, the next speed limit, the minutes until the engine is warm.

![Meridian with a route](docs/meridian.jpg)

**This build targets one car:** a BMW G22 420i Coupé with the B48 2.0 litre four (184 PS / 135 kW) and iDrive 7. Upstream Meridian was developed and validated on an X5 xDrive40i (G05). The pictures are from the upstream test bench, with an invented map and invented songs; the G22 calibration is described below.

![Six states: with a route, without one, before the phone connects, cold engine, over the limit with cruise control, on a call](docs/states.jpg)

## G22 420i calibration

The G22 numbers live in [apps/meridian_cluster/vehicle.js](apps/meridian_cluster/vehicle.js), so a later owner can change them in one place.

| Item | Value in this build | Where it comes from |
|---|---|---|
| Engine | B48 2.0 l turbo four, 1,998 cm³, 184 PS / 135 kW at 5,000–6,500 rpm, 300 Nm at 1,350–4,000 rpm | BMW technical data, 420i Coupé, 03/2021 |
| Transmission / drive | 8-speed Steptronic, rear-wheel drive | same |
| Performance | 0–100 km/h 7.5 s, top speed 240 km/h | same |
| Fuel tank | **59 litres** (the setting starts at 59) | same |
| Engine oil capacity | 5.25 l | same |
| Tyres | 225/50 R17 98Y XL | same |
| Tachometer | 1–7 (7,000 rpm at the end); **red zone starts at 6,000 rpm** | 6,000 rpm confirmed by the owner on this car |
| Cold-oil rev ceiling | 3,000 rpm floor; 3,500 rpm at 20 °C; rises linearly to 6,000 rpm at 80 °C | engineering calibration, not a BMW specification |
| Oil temperature bands | warm 79 °C, high 122 °C, red 130 °C, scale end 138 °C | upstream values, consistent with the B48 oil temperatures seen on this car (about 100–110 °C) |
| Coolant temperature bands | warm 72 °C, high 112 °C, red 118 °C, scale end 124 °C | upstream values, consistent with observed B48 coolant temperatures (about 95–105 °C) |
| Warm-up model | 103 °C target | engineering estimate |

BMW quotes the 420i power peak up to 6,500 rpm; the **instrument red zone** shown here is the owner-confirmed 6,000 rpm. The cold-rev curve and warning colours are conservative calibrations, not BMW specs. Source for the official data: [BMW 4er Coupé 420i technical data, 03/2021](https://newsroom.bmwgroup.com/global/download/21ab690c-2a29-4b77-9c9d-1f6ebc4a092b/20260724092720868-0.pdf).

## Dependencies checked against the target car

Screenshots from the target car (2026-12-26) show:

| Component | Meridian requires | On the target car | Result |
|---|---|---|---|
| cluster renderer (`仪表盘渲染器`, from robertnisipeanu/idrive-apps) | `cluster-render >= 0.10.0` | **0.11.0** installed | Compatible. Meridian does not use the 0.11-only host turn-card fields; it checks `hostLayers` and `hostLayout` and the log reports no missing renderer features. |
| Maps on cluster engine (`waze-on-cluster`) | `waze-on-cluster >= 0.18.0` | The installed Maps on cluster app is **0.11.3**, whose own `release.json` requires `waze-on-cluster >= 0.19.0`; the provider is therefore at least 0.19.0 | Compatible. The screenshots do not show the provider's own version number, only the app that depends on it; the map working on the cluster confirms it is present. |
| GPU renderer (`GPU 渲染器`, mgu-render, cauliflowermossgrape) | Not a Meridian dependency | **2.1.20** installed | Extra third-party component. Meridian's instrument theme talks to cluster-render, not to this GPU renderer. Keep or remove it independently; if the animation problem below is investigated, removing it is a useful A/B test. |

No dependency version mismatch was found. Meridian's `requires` stays at the upstream minimums (`cluster-render 0.10.0`, `waze-on-cluster 0.18.0`) so the car can also use an older renderer if needed. The car in the screenshots had upstream Meridian **0.1.15** from `Drake1804`; install this repository's release to get **0.2.0**.

### Known on the target car (to be followed up)

On the real car, the big song card was measured appearing only in the last ~0.7–0.8 s of its six-second window, and the welcome/goodbye light was not visible. The bench check for the card passes, and the app log shows no renderer refusal. This looks like a cluster-render/real-display animation issue rather than the `openTill` logic. 0.2.0 adds diagnostic log lines (`theme: show welcome|boot`, `theme: card open/close requested`, `theme: card morph ...`, `theme: welcome/goodbye light ...`) so a new QR log can pinpoint whether the app sends the change and the renderer fails to draw it. See the local analysis notes for the video/log timeline.

## Into the car

You need the [MGU Store](https://github.com/robertnisipeanu/mgu-store) on the head unit, and the car has to be online. You don't need a GitHub account.

1. **Stop the theme you have now.** Open its app, stop it, and turn off its start with the car. Meridian stays off the screen as long as another theme is on it.
2. **In the car's settings, set Instrument cluster > Central display area to Map view.**
3. **Add this repository to the Store**: Sources > Add source (under Settings in older versions), type `qq542697044/meridian-cluster`, pick **Releases**.
4. **Install Meridian G22** (or update the existing Meridian; the app id is unchanged). The Store brings Maps on cluster and the cluster renderer along if they are missing.
5. **Restart the head unit once, even if nothing asks for it**: Settings > Restart head unit in the Store. Connect the phone after that. Only then does CarPlay offer the map in the size of the theme. Before, it is small.
6. **Open Meridian G22 once.** Its page says what works and what is missing. The app id is the same as upstream Meridian, so settings should survive the update; after installing, check the four units, the clock and the fuel tank (the G22 default is 59 l).

The target car already runs metric settings (km/h, km, °C, l/100 km) and a 24-hour clock. This build keeps upstream's US defaults so the existing test suite and other cars behave as before; set those four units and the clock once in the app if a fresh install starts in US units. The `Phone map` setting includes the G22-requested **"On while navigating"** choice (music until a route starts); the default remains "On".

To take it off again: **Stop theme** on its page gives you BMW's gauges back at once, and the Store removes the app.

The branch `main` works as a source too. The car then builds the app itself, which takes a few minutes, and every change to the app counts as an update, even without a new version. Try it if the Store refuses the release because the app asks for something the head unit does not have: a build in the car can leave that out.

## What its page tells you

| Line | Good | If not |
|---|---|---|
| Theme | on the cluster | It says why BMW's gauges are showing, or which other theme to stop |
| Cluster renderer | connected | Install or update Maps on cluster in the Store |
| Phone map | on the cluster, in full size | Set Map view (step 2), connect the phone, or start a route once. If the map is there but small, the line says what to do. Most often it is the restart in step 5 |
| Speed, revs | both have numbers | Without a speed the theme stays off |
| From the car | 17 of 17 kinds of values | The next line names the missing ones |
| Not seen yet | nothing is missing | Their places on the cluster stay empty |
| Song, turn, call | what is on right now | |

**Settings > QR log** shows the app's log as codes. Photos of them are enough to find out what went wrong: `kit/tools/qrlog_decode.py` turns them back into text (it needs `pip install zxing-cpp pillow`). Street names, destinations, callers and song titles are not in the log.

## Settings

| Setting | Choices, the first one is the default |
|---|---|
| Start with the car | on, off |
| Show the theme in | every drive mode, Sport only, every mode except Sport |
| Speed in | mph, km/h |
| Distance in | miles, kilometers |
| Temperature in | Fahrenheit, Celsius |
| Fuel use in | mpg, l/100 km |
| Speed shown | as BMW shows it, true speed |
| Clock | 12-hour, 24-hour |
| Phone map | on, on while navigating, off |
| Turn card | on, off |
| Rev limit while the oil is cold | on, off |
| Room for BMW's messages | on, off |
| Fuel tank | 59 liters (G22 420i), or any size from 35 to 90 |

The way to a turn is in the unit you chose for distances, whatever the phone counts in. A speed limit stays the number on the sign. The date has the day before the month once all four units are metric.

When the phone map is set to "on while navigating", the song or call takes the middle of the cluster while no route runs; the map window comes up as soon as the car or the phone reports navigation. The map picture itself still comes from Maps on cluster, and a phone that sends no picture leaves the music where it is.

## Another car

This build is calibrated for one car, a **G22 420i Coupé** with a gasoline engine. Upstream Meridian was made for an X5 xDrive40i; the G22 calibration is in [vehicle.js](apps/meridian_cluster/vehicle.js). If you try either build in another car:

- **Set the size of your fuel tank** in the settings, in liters (a US gallon is 3.8 liters). The car sends only how many liters are left. The line under the range counts from this size, and the range turns amber below 13% of it. The G22 default is 59 l.
- **The rev counter's red part starts at 6,000 rpm** in this build, and the red zone covers the 6 and 7 labels; the gauge still ends at 7,000. The colors of the oil and water temperature use the values in `vehicle.js`. None of that is a setting; for a diesel or another engine, adjust `redline`, `top`, `cold`, `oil`, `water` and `hot` in [vehicle.js](apps/meridian_cluster/vehicle.js). `model.js` and `shaders.js` read them.
- **Try it parked first**, and check that BMW's warning lamps still show. The G22 is outside upstream's validated X5 scope; this fork's calibration is an informed starting point, not a BMW specification.

Something is wrong, or it works in your car? Open an [issue](https://github.com/qq542697044/meridian-cluster/issues) with the model, the year and what Meridian's page says. Before you add a photo, look for street names and other private things in it.

## On a computer

The bench builds the app as the Store does, runs it against a pretend car, and draws what it sends to the cluster. It needs Node 18 or newer and Python 3, nothing else.

```bash
node bench/server.js
```

Then open http://localhost:8078. The buttons choose drives, events, modes and settings.

```bash
node bench/test.js
```

Runs every check: all settings, the app's own page, a phone that comes and goes, its map in every size, calls, tires, doors, lost signals, crashes, another theme. It takes about 25 minutes. A word after it picks the checks whose name has that word. The top of the file says how to split it over several copies.

```bash
node bench/drive.js 20
```

Drives for 20 minutes and prints memory, processor load and traffic.

With `REAL_SERVICE=<program>` in front, the bench also sends everything to the car's real drawing service. The program gets the path of a socket and has to start [cluster-render](https://github.com/robertnisipeanu/idrive-apps) on it.

The car runs Node 8.16.2. `APP_NODE=<path of that node>` in front runs the app itself on it. Two more checks find code that is too new for it:

```bash
node tools/check-es2017.js
```

```bash
node tools/check-node8.js
```

A car refuses the whole app when the app asks for one name the car does not have. So one check installs it on a pretend head unit, with the Store's own installer, which it fetches from GitHub. That head unit has the names in [car-services.json](tools/car-services.json), all of them seen in cars. The same check asks Maps on cluster's own code whether it finds the size of our map in the installed app:

```bash
node tools/test-install.js
```

With the path of a package after it, it installs that package instead.

GitHub runs all of this on every push, with the app on Node 8.16.2.

## Making a release

The Store reads the release named [catalog](https://github.com/qq542697044/meridian-cluster/releases/tag/catalog). It holds the app's package, its icon, and `catalog.json`, which names the newest version.

1. Raise `version` in [app.json](apps/meridian_cluster/app.json). The Store offers an update only when it goes up.
2. Change [docs/RELEASE.md](docs/RELEASE.md) if it no longer fits. It is the text on the release's page.
3. Push to `main`.
4. On GitHub, open **Actions > Release** and press **Run workflow**. This does the same:

```bash
gh workflow run Release -R qq542697044/meridian-cluster
```

It runs every check first and uploads only if they all pass. The Store in the car then shows the update.

A published version never changes, because a car may have it already. If the app differs from what is published under its number, the run stops and asks for a higher one. To see what a run would do, without uploading anything:

```bash
node tools/publish.js --dry-run
```

## What is where

| Path | What |
|---|---|
| `apps/meridian_cluster/main.js` | the app: starts and stops the theme, its page on the central display |
| `feed.js`, `media.js`, `messages.js`, `turns.js`, `nav.js` | listen to the car: gauges, song and calls, BMW's messages, turns |
| `phonemap.js` | whether the phone's map is on the cluster, and how large its picture is |
| `start.js` | how long a start took, and what it waited for |
| `vehicle.js` | the G22 420i calibration: redline, tank, cold-oil curve, temperature bands |
| `model.js` | decides what to show, in plain values |
| `theme.js`, `shaders.js`, `letters.js`, `motion.js` | draw it on the cluster |
| `light.js` | the light that welcomes and says goodbye. The cluster gets the whole movement before it begins and plays it by itself |
| `backdrop.js` | the blurred cover behind the music |
| `art/` | lettering and icons, made by `bench/bake.js` |
| `app.json` | the signals it listens to, its settings |
| `icon.png` | the app's tile in the Apps menu, 140 × 140. Made from `bench/icon.svg` by `bench/bake.js` |
| `bench/` | the test bench. Nothing of it goes into the car. `film.js` and `clip.py` make the moving picture above |
| `prototype/` | the design as a page for the browser. The bench's pretend car drives by its simulation |
| `kit/` | the MGU App Kit the app is built with. My changes are marked "Meridian" |
| `tools/` | makes and uploads a release, installs it on a pretend head unit, and checks the code for the car's Node version |
| `mgu-repo.json` | tells the Store how to build the app from the branch |

## Rules the code keeps

- It only listens. It never sends anything to the car's control units.
- BMW's warnings come first: the foot line opens for them.
- A warning about a tire or a door shows only what the car itself sends. BMW's own warning comes first and still counts.
- A value that does not come leaves its place empty. Nothing is guessed, with one exception: a car that is switched off and sends no speed shows 0.
- The phone's map is never stretched. A small picture gets a small window.
- Switched off, Meridian comes onto the cluster only when somebody has just got in and the doors are shut, once, and never while the cluster is dark. It leaves when the car says that nobody is in it, when the cluster goes dark, or after half an hour.
- The welcome and the goodbye never hold anything back: put it in gear, or BMW has something new to say, and the light is over.
- While a door is open, the cluster takes its screen back for about eight seconds and shows BMW's own gauges. No app can draw there then, so Meridian's lights play before a door opens or after it is shut.
- No speed, no renderer, too many errors or another theme on the screen: Meridian leaves, and BMW's gauges are back.
- Nothing leaves the car.

## Licenses

Meridian's own code is under GPL-3.0-or-later ([LICENSE](LICENSE)).

The drawing client, the turn reader, the kit and the picture decoders are by others and keep their own licenses. [NOTICE](apps/meridian_cluster/NOTICE) names them. The lettering is Saira and Exo 2 (SIL Open Font License).

BMW has nothing to do with this app.
