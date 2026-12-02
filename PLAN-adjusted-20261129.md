# The family's adjusted plan (given by the user on 2026-11-29)

> Superseded on 2026-12-01 by `PLAN-itinerary-20261201.md`. The dates and the order of the stops still hold, but two of the houses named here are not the ones that were booked (Sedona is a house in the Village of Oak Creek, Tucson is an east-side house), and the day timings changed with the flights. Kept as the record of what was asked on Nov 29.

This is the plan to work from. It replaces both the Utah trip and the earlier Phoenix-Tucson loop. The page at /arizona2/ presents THIS plan: https://ibendavi.github.io/winter-trip-2026/arizona2/ . The first /arizona2/ build (commits 409b3a1 and 124e194) was made from the wrong baseline (the old /arizona/ page) and is superseded; it is archived in `versions/20261129_174846/`.

Party: Zahi, Ayelet, Shelly, Maia, Romy, Tal. All six travel. The lodging links were searched for 7 adults.

## As given

- Dec 19-22: Zahi, Romy, Shelly and maybe Maia visit the grandparents (Menlo Park). A rental car there still needs booking.
- Dec 22: meet Ayelet and Tal at Phoenix airport, pick up the car (Costco rental, booked), drive to Sedona.
- Dec 22-26: Sedona, 4 nights, Airbnb listing 1533269834566959727.
- Dec 26-28: Ajo, 2 nights, Sonoran Desert Inn (book 2 rooms), https://www.sonorancc.com/
- Dec 28-31: Tucson, 3 nights, Airbnb listing 1077496178704719261.
- Dec 31-Jan 2: Bisbee, 2 nights, Airbnb listing 835696145235202370.
- Jan 2: drive to PHX, return the car, afternoon flights to CMH, BRO and BOS.

Listing links without tracking parameters:

- https://www.airbnb.com/rooms/1533269834566959727?check_in=2026-12-22&check_out=2026-12-26&adults=7
- https://www.airbnb.com/rooms/1077496178704719261?check_in=2026-12-28&check_out=2026-12-31&adults=7
- https://www.airbnb.com/rooms/835696145235202370?check_in=2026-12-31&check_out=2027-01-02&adults=7

## Request

Review it, find issues and opportunities, and for each location list things to do, restaurants, special events and special activities (in the Airbnb or elsewhere). Nothing but the car is booked, so things can change. Then update the website at /arizona2/.

## Suggested shape inside this skeleton (reviewed 2026-11-29)

The dates, stays and order above are the family's and are not changed. What happens inside each day is the suggestion the site makes. `app/trip-data.ts` is the detailed source; this table is the short form. Research notes with sources are in `research/20261129/` (local only).

| Date | Plan | Night |
|---|---|---|
| Sat-Tue Dec 19-22 | Grandparents in Menlo Park. Book the Bay Area car and Dec 22 flights that land at PHX by noon. | Menlo Park |
| Tue Dec 22 | Meet at PHX, Costco rental, I-17 to Sedona by 4 (sunset 5:21). Shop in West Sedona. | Sedona 1/4 |
| Wed Dec 23 | Courthouse Butte or Bell Rock in the sun. Chapel and Tlaquepaque (both closed Dec 25). Airport Mesa by 4:15: full moon rises 4:59. | Sedona 2/4 |
| Thu Dec 24 | Montezuma Castle 9:00, the Well, Tuzigoot before lunch (the monuments may close early), lunch in Cottonwood, Copper Art Museum. Jerome only before 2. Shop for two days. | Sedona 3/4 |
| Fri Dec 25 | Trailheads free, no shuttle: Cathedral Rock by car before 8:30, or Fay Canyon and Doe Mountain. Jeep tour at 1:00 (or 10:30 with lunch at Page Springs). Cook. | Sedona 4/4 |
| Sat Dec 26 | Leave 8:00. Musical Instrument Museum 10:00-1:15. Safeway at Buckeye. Ajo by 4:45 (sunset 5:34). | Ajo 1/2 |
| Sun Dec 27 | Leave 8:15. Organ Pipe: visitor center 9:00, Ajo Mountain Drive, 2:00 patio talk, Desert View Trail at sunset. Dark sky until moonrise 10:04 pm. | Ajo 2/2 |
| Mon Dec 28 | Leave 7:00. Desert Museum by 9:45 (raptor flight 10:30). Gates Pass. San Xavier (open to 4). Tucson house (a replacement: the one in the plan is taken). | Tucson 1/3 |
| Tue Dec 29 | I-19: Titan Missile Museum 10:00, Tubac, Tumacácori. Hockey 6:30 pm. | Tucson 2/3 |
| Wed Dec 30 | Sabino Canyon 9:00 shuttle or Pima Air & Space. Mercado and Mission Garden (closes at 2). Dinner at The Coronet. ZooLights or the hot tub. | Tucson 3/3 |
| Thu Dec 31 | Leave 7:20. Kartchner 9:00 Rotunda and Throne Room. Tombstone (1:00 gunfight). Bisbee by 3:15. New Year's Eve. | Bisbee 1/2 |
| Fri Jan 1 | Queen Mine 10:30. Erie Street. Whitewater Draw cranes. Museum, ghost walk. | Bisbee 2/2 |
| Sat Jan 2 | Leave 9:00. 206 miles to the PHX Rental Car Center. Late flights from Terminal 4: BRO 4:17 pm, CMH 4:52 pm, BOS 5:13 pm. | Home |

Flights as listed by Google Flights on 2026-11-29 (airlines retime; confirm when booking):

- Sat Jan 2 from PHX. CMH nonstops: Southwest 8:50 am, American 10:01 am, Southwest 1:55 pm, American 4:52 pm (arr 10:35 pm), Southwest 7:15 pm (arr 12:50 am). BOS nonstops: Delta 12:50 pm, American 5:13 pm (arr 11:59 pm), red-eyes JetBlue 10:20 pm, American 10:46 pm, Delta 11:07 pm. BRO: American via DFW at 1:20, 2:17, 3:19, 4:17 and 5:02 pm, all arriving 10:59 pm except the 1:20 (7:31 pm); the 5:02 pm has a 46-minute connection; United via IAH at 1:35 pm (arr 7:51 pm). Harlingen (HRL): Southwest 4:10 pm via DAL (arr 10:25 pm) and 5:25 pm via HOU (arr 11:45 pm).
- Tue Dec 22 into PHX. From CMH nonstop: American 6:20 am (arr 8:58 am), Southwest 9:35 am (arr 11:55 am). From SFO nonstop: Southwest 5:10 am (arr 8:10), American 5:50 am (arr 9:04), United 7:05 am (arr 10:10), American 8:21 am (arr 11:27), American 11:56 am (arr 3:03 pm). SJC showed only one-stop flights (Alaska, Delta).

Lodging as read from the listings on 2026-11-29 (six guests, the family's dates, all fees):

- Sedona house: available, $2,180 for 4 nights. Free cancellation 24 h; partial refund only before Dec 15.
- Ajo, Sonoran Desert Inn (online booking at https://54e4fbf3ea057.sirvoy.me/): Gallery Suite 3 (sleeps 4) $200/night, Deluxe Two Queens $155, Kitchenette King $155, Deluxe One Bed $145. Mesquite Family Suite and Gallery Suites 1 and 2 not offered for Dec 26-28.
- Tucson house in the plan: NOT available (calendar blocked Dec 23 to Jan 2). Replacements open for Dec 28-31: Midtown 5 BR / 3 BA with heated hot tub, listing 766966076550501865, $1,680 (suggested); "Sun & Fun in the SW", east side, 607993712573717253, $1,018, free cancellation before Dec 27; "My Grandma's House", 1555834433553432847, $1,072, non-refundable after 24 h.
- Bisbee house: available, $670 for 2 nights. Free cancellation until 4:00 pm Dec 1; partial refund until Dec 24.

## Open decisions (the family's)

1. Where to sleep on Jan 1: keep Bisbee and take the late flights (suggested); or New Year's Eve in Bisbee and Jan 1 near PHX if someone needs an earlier flight. A Tucson/Bisbee swap is the third option.
2. Sedona at Christmas: accept 58/33 F (about 50/26 in a strong El Niño year) and the host's fixed cancellation policy.
3. Ajo: Gallery Suite 3 with the Kitchenette room (suggested), or two rooms with two queen beds.
4. Tucson: which house replaces the one that is taken (Midtown suggested; the east-side one is cheaper and cancellable).
5. The Dec 26 stop: Musical Instrument Museum (suggested) or Montezuma Castle with Arcosanti.
6. Six travelers or seven.

## Book first

The four stays (one house is already gone), the late Jan 2 flights, Dec 22 morning flights into PHX (land by noon), Kartchner 9:00 on Dec 31 (six seats, $180), a Christmas Day jeep tour, Christmas Eve and New Year's Eve dinners.
