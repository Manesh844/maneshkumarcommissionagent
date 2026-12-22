/* ============================================================
   MANESH KUMAR COMMISSION AGENT — storefront + admin application
   Externalised out of index.html so the page ships ONE cacheable,
   same-origin script instead of a ~4,800-line inline <script>.
   Loaded WITHOUT defer on purpose: it must execute at exactly the
   point in the document where it used to be inline (after the markup
   it wires up, and before the deferred catalog.js runs).
   SECURITY: no third-party code, no dynamic code execution, no remote script
   loading, and the only clipboard writer is the guarded safeCopyText() below.
   ============================================================ */

"use strict";

/* Offline fallback catalogue — used only when catalog.js cannot load */
const FALLBACK=[{"id":"hhc-3764133","n":"Astronaut Galaxy Star Projector Lamp with Built-in Bluetooth Speaker & Remote Control","cat":"home","cl":"Home & Living","e":"🏠","cost":3709.0,"price":8600,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/21/12d164875feab4c23a652a0247926d10.png","d":"Transform any room into a breathtaking cosmic display with this Astronaut Galaxy Star Projector Lamp. Designed in a charming space astronaut figurine, this multi-functional night light projects vibrant, swirling nebula clouds and twinkling stars onto walls and","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-1966106","n":"Colorful Starry Sky Galaxy Projector Nightlight Child Bluetooth USB Music Player Star Night Light Romantic Projection Lamp Gifts(with remote )","cat":"home","cl":"Home & Living","e":"🏠","cost":2586.0,"price":6000,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2021/10/31740bf5-31ea-4a14-b65d-e3ea915da4fa.jpg","d":"Features;It also can be plugged into a U disk or a card reader to play music, can adjust brightness, can adjust music volume, up and down music, pause, BT Music modeVarious Lighting modes: You can choose your favorite colors combined with laser star in 14 diff","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3753470","n":"High-power Led Torch Light Rechargeable Flashlight And Multifunctional Tactical Hammer &amp; Power Bank To Charge the Phone With Box (random Color)","cat":"home","cl":"Home & Living","e":"🏠","cost":515.0,"price":1200,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/11/11/9ce10cd02c75268dd374aa3ab26c9493.mp4","d":"USB Charging Super Bright LED Flashlight With Safety Hammer Side Light Torch Portable Work Lights Outdoor Adventure LightingVersatile Illumination: Adapt to various lighting needs with spotlight, floodlight, and strobe modes. Rechargeable Convenience: Say good","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3753388","n":"High-power Led Torch Light Rechargeable Flashlight And Multifunctional Tactical Hammer &amp; Power Bank To Charge the Phone With Box (random Color)","cat":"home","cl":"Home & Living","e":"🏠","cost":592.0,"price":1400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/11/08/8b787c287a07156b655be97845994d45.mp4","d":"USB Charging Super Bright LED Flashlight With Safety Hammer Side Light Torch Portable Work Lights Outdoor Adventure LightingVersatile Illumination: Adapt to various lighting needs with spotlight, floodlight, and strobe modes. Rechargeable Convenience: Say good","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3109638","n":"11 Piece Power Resistance Band Set Strength Training Yoga Sports Fitness Band Equipment for Men and Women","cat":"travel","cl":"Travel & Outdoor","e":"🎒","cost":1167.0,"price":2700,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/02/61dgwhUDQiL._AC_SX569_.jpg","d":"11 Piece Power Resistance Band Set Strength Training Yoga Sports Fitness Band Equipment for Men and WomenMultiple training options: 11 pieces of fitness belt set, with this complete exercise kit, you will not miss any opportunity to challenge various training ","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-3760486","n":"3 Piece Motivational Water Bottle Set BPA Free Plastic Gradient Colors For Students Fitness And Daily Use | Random Color","cat":"travel","cl":"Travel & Outdoor","e":"🎒","cost":1603.0,"price":3700,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/10/08b56f248c249c84f2da017b7499d226.mp4","d":"3 Piece Motivational Water Bottle Set Crafted From BPA Free Plastic For Safe And Reliable Use. Each Bottle Features Gradient Colors With Motivational Time Markings To Encourage Regular Hydration Throughout The Day. Designed With A Durable And Lightweight Build","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3089561","n":"Adorable Baby Dinosaur-Themed Cloth Organizer and Storage Handbag – Portable, Lightweight, and Multi-Functional Nursery Storage Solution for Baby Essentials, Toys, Diapers, and Clothes - Random Color","cat":"travel","cl":"Travel & Outdoor","e":"🎒","cost":256.0,"price":599,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/04/0b77d619dcc0dd301a1cd2b6bf8d9781_92346daf-e38f-472b-90cf-53e802b38794.jpg","d":"Adorable Baby Dinosaur-Themed Cloth Organizer and Storage Handbag – Portable, Lightweight, and Multi-Functional Nursery Storage Solution for Baby Essentials, Toys, Diapers, and Clothes - Random Color\r\n\r\n \tThis storage bag design with cartoon patterns, looks cr","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3182477","n":"Foot Pedal Resistance Band Elastic Sit-Up Pull Rope Yoga Fitness Gym - Elastic Pull Ropes Tummy Trimmer ( Random Color )","cat":"travel","cl":"Travel & Outdoor","e":"🎒","cost":761.0,"price":1800,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/10/14/3809c41f161a1ac4bbac9ecbe0a49a6a.mp4","d":"Foot Pedal Resistance Band Elastic Sit-Up Pull Rope Yoga Fitness Gym - Elastic Pull Ropes Tummy Trimmer ( Random Color )DURABLE AND HIGH QUALITY: Scarlett Pull Reducer, Abdominal Exerciser for Men and Women has Strong elastic toning tube. It is combination of ","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-3760798","n":"4 In 1 R1SL Selfie Stick Featuring A Bluetooth Remote, Tripod Stand, Light And Retractable Mobile Holder","cat":"gadgets","cl":"Gadgets","e":"📱","cost":1461.0,"price":3100,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/06/18/fe051e6aa20885a277fe0cdc89c75ce4.mp4","d":"Description4 In 1 R1SL Selfie Stick Designed With Multiple Functions In One Device. It Features A Bluetooth Remote, Desktop Stand, Retractable Mobile Holder, Anti-Shake Stabilizer And Tripod Stand Design. The Portable And Stretchable Construction Makes It Conv","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3215515","n":"7-in-1 Ultra Smart Watch – Advanced Multi-Feature Fitness Tracker with Heart Rate Monitor, Sleep Tracking, Bluetooth Calling, Sports Modes &amp; More Random Color Straps","cat":"gadgets","cl":"Gadgets","e":"📱","cost":2067.0,"price":4400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/06/WhatsApp-Image-2024-06-20-at-1.58.44-PM-1.jpeg","d":"7-in-1 Ultra Smart Watch – Advanced Multi-Feature Fitness Tracker with Heart Rate Monitor, Sleep Tracking, Bluetooth Calling, Sports Modes &amp; More Random Color Straps\r\nDescription:\r\nThis 7 in 1 Ultra smartwatch is the perfect accessory for both men and wome","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3447521","n":"7-in-1 Ultra Smart Watch – Advanced Multi-Feature Fitness Tracker with Heart Rate Monitor, Sleep Tracking, Bluetooth Calling, Sports Modes &amp; More Random Color Straps - Smartwatch With 6 Silicone Stripes And 1 Metal Strip","cat":"gadgets","cl":"Gadgets","e":"📱","cost":2445.0,"price":5200,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/07/f66e7f19b857816358bb2648a51c1af9.mp4","d":"7 in 1 Ultra Smart Watch | 2.0\" LCD | 7 Premium Straps | Bluetooth Calling | Wireless Charging | Heart Rate, GPS &amp; Sleep TrackerDescription:Upgrade your lifestyle with the 7 in 1 Ultra Smart Watch, featuring a 2.0-inch high-resolution LCD display and 7 int","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3127245","n":"A58 Plus 6 in 1 - Smartwatch For Women | Best Quality Smart Watch For Girls | Perfect For Gift","cat":"gadgets","cl":"Gadgets","e":"📱","cost":3077.0,"price":6500,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/06/17/d0ff2c583da874e84b0ec8456726ab0c.mp4","d":"The A58 Plus 6 in 1 Smartwatch for Women combines fashion, technology, and functionality to create the ultimate smart accessory for modern women. Crafted with a sleek, feminine design, this premium-quality smartwatch offers a wide range of smart features that ","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-1118843","n":"(2pcs) New Mini Driving Fog Light for All Motorcycle, Cars, Jeep(2pcs) Dual Function White-Yellow Lens Projectors Auxiliary Light 20w free button","cat":"automotive","cl":"Automotive","e":"🚗","cost":802.0,"price":1800,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/01/WhatsApp-Image-2024-01-24-at-9.38.21-PM.jpeg","d":"Discription• 2 fog light with free button Mini driving fog light for all vehicles • Dual function white-yellow lens projectors • Suitable for motorcycles, cars, and jeeps • 20w power output for bright illumination • Easy to install with free button included • ","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-1118889","n":"1Pc New Mini Driving Fog Light for All Motorcycle, Cars, Jeep  Dual Function White-Yellow Lens Projectors Auxiliary Light 20w (Metal Body)","cat":"automotive","cl":"Automotive","e":"🚗","cost":339.0,"price":749,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/01/WhatsApp-Image-2024-01-24-at-9.45.01-PM-1-1.jpeg","d":"DiscriptionMini driving fog light for all vehicles • Dual function white-yellow lens projectors • Suitable for motorcycles, cars, and jeeps • Provides 20w of auxiliary light • Perfect for enhancing visibility in foggy conditions Product include. 1×1 inch spot ","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-1461328","n":"2Pcs RGB 17cm Silicon Flexible 9-LED Strip DRL Daytime Multicolor Light | SMD LED Fancy Light (RGB) For Car Bumper And Bikes","cat":"automotive","cl":"Automotive","e":"🚗","cost":480.0,"price":1100,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/04/WhatsApp-Image-2024-04-17-at-6.20.58-PM-1.jpeg","d":"Discription ■Safe Attention: When installing our RGB Silicon Flexible 9-LED light strips, please connect the red wire to Positive(+), and the black wire to Negative(-), and make sure the surface is clean and smooth. The maximum power is 12V, please do not exce","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-2024693","n":"Bluetooth control angel wing light multicolor for all bikes and car uneversa","cat":"automotive","cl":"Automotive","e":"🚗","cost":3569.0,"price":7900,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/01/29/3f7ba589732aa8876406b6dc9203af50.mp4","d":"Specification:Upgrade your ride with our Bluetooth-Controlled Angel Wing Light, designed for all bikes and cars! This unique, multicolor LED light provides a stunning visual effect, adding a personalized touch to your vehicle. Easily control the colors and lig","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-3754116","n":"SAFETY Disposable Gel & Clot Activator Serum Separator Vacuum Blood Collection Tubes (Glass, 3ml, 13x75mm) - Pack of 100","cat":"beauty","cl":"Health & Beauty","e":"💄","cost":2165.0,"price":5200,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/04/c80f0655a11bd111b13ff4d172ffc8da.mp4","d":"The Yellow Top Blood Collection Tube is a professional-grade serum separator tube (SST) used for collecting, clotting, and separating blood samples for laboratory testing. Equipped with a clot activator and gel, this tube ensures rapid clot formation and clean","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-3754924","n":"Foot Pedal Resistance Band Elastic Sit Up Pull Rope For Yoga And Fitness Tummy Trimmer Providing Durable Quality Comfortable Use (Random Color)","cat":"beauty","cl":"Health & Beauty","e":"💄","cost":677.0,"price":1700,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/27/f6e49dc1860f24023c336efa9f414532.jpg","d":"Foot Pedal Resistance Band Elastic Sit-Up Pull Rope Yoga Fitness Gym - Elastic Pull Ropes Tummy Trimmer (Random Colors)DURABLE AND HIGH QUALITY: Scarlett Pull Reducer, Abdominal Exerciser for Men and Women has Strong elastic toning tube. It is combination of L","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-2920870","n":"Foot Pedal Resistance Band Elastic Sit-up Pull Rope Yoga Fitness Gym – Elastic Pull Ropes Tummy Trimmer |  Spring Tummy Trimmer ( Random Color )","cat":"beauty","cl":"Health & Beauty","e":"💄","cost":550.0,"price":1400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/10/09/841438536d51e6a780828c5a230af568.mp4","d":"Foot Pedal Resistance Band Elastic Sit-up Pull Rope Yoga Fitness Gym – Elastic Pull Ropes Tummy Trimmer | Spring Tummy Trimmer ( Random Color )DURABLE AND HIGH QUALITY: Scarlet Pull Reducer, Abdominal Exerciser for Men and Women has Strong elastic toning tube.","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-3760945","n":"Glow & Lovely Advanced Multi Vitamin Serum In Cream Daily Skin Glow Jar","cat":"beauty","cl":"Health & Beauty","e":"💄","cost":339.0,"price":849,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/06/21/45f5fc8b5c08573056c67e25df1e2ac6.png","d":"Give your skin a superior daily upgrade with Glow &amp; Lovely Advanced Multi Vitamin Serum In Cream. This advanced formulation represents the modern evolution of classic skincare, combining the intensive, targeted benefits of a face serum with the deep, prote","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3754843","n":"Omni-Glow Kids' Digital Adventure Watch – Multi-Color LED Light-Up Edition ( random colour )","cat":"fashion","cl":"Fashion","e":"👗","cost":452.0,"price":999,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/26/ad1598dad3bbedcc5eac084abebf37ae.mp4","d":"Key ResponsibilitiesWhile this is a toy-inspired accessory, it carries several \"heroic\" duties for its wearer:Time Management: Encourages children to keep track of their daily schedules and \"mission\" start times.Safety &amp; Durability: Designed to withstand d","s":5,"g":1,"c":1,"t":1,"m":0},{"id":"hhc-2518522","n":"Projector Watch for Kids (Random design)","cat":"fashion","cl":"Fashion","e":"👗","cost":593.0,"price":1400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/12/WhatsApp-Image-2024-12-27-at-6.52.35-PM.jpeg","d":"Product DescriptionProduct details of Ben 10 Projector Digital Watch For Kids24 Images Projector Watch Digital Wrist Watch for Boys and Girls Gift X-mas GiftSafe for Health of Childrens Best Material Attractive Some Thing That Kids Will Definitely Enjoy Durabl","s":5,"g":1,"c":1,"t":1,"m":0},{"id":"hhc-3761690","n":"Watch for Girls Diamond Touch Screen LED Watch for Ladies  Stylish Fashion Watch For Girls in Silver Stone Square Dial Shape For Gift","cat":"fashion","cl":"Fashion","e":"👗","cost":592.0,"price":1400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/07/21/6c646b61aaad5660405da0b46f159b65.mp4","d":"The Ultimate Luxury Stainless Steel Digital LED Jewelry Watch for WomenIn the world of modern fashion, a timepiece is no longer just a tool for telling time—it is a statement of elegance, a reflection of personality, and a centerpiece of your jewelry collectio","s":5,"g":1,"c":1,"t":1,"m":0},{"id":"hhc-3762850","n":"D20 Ultra Fitness Smart Bracelet Watch – Bluetooth Heart Rate & Blood Pressure Monitor (Black)","cat":"fashion","cl":"Fashion","e":"👗","cost":620.0,"price":1400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/07/29/0dc411b553e94390277c7fe618bd3744.jpeg","d":"The D20 Ultra Fitness Smart Bracelet combines style and functionality in a compact wearable device. Designed to help monitor your daily fitness activities, it features heart rate monitoring, blood pressure tracking, step counting, and sleep monitoring. With Bl","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-3758082","n":"Mini Portable Thermal Printer | Wireless Bluetooth Pocket Photo Printer | 1 Paper Roll Included | Random Colour","cat":"books","cl":"Books & Stationery","e":"📚","cost":2656.0,"price":5900,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/04/24/41fad01da2d32f67a49a8d7f1523e25e.mp4","d":"This Mini Portable Thermal Printer Is A Smart And Convenient Device Designed For On-The-Go Printing. Featuring wireless Bluetooth connectivity, it easily pairs with smartphones to print notes, photos, labels, and receipts without the need for ink. The pocket-s","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-3762998","n":"BTS Dual Side Printed Acrylic Keychain 2 Inch | Glossy K-Pop Key Ring | Premium Gift for BTS Fans & K-Pop Lovers","cat":"books","cl":"Books & Stationery","e":"📚","cost":311.0,"price":699,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/07/31/af35533de04212f79e4b09eb26f8b934.mp4","d":"Carry your favorite BTS-inspired design wherever you go with this high-quality acrylic keychain. Printed on both sides with vibrant, long-lasting colors and finished with a glossy shine, this lightweight keychain is perfect for keys, backpacks, handbags, or as","s":5,"g":1,"c":1,"t":0,"m":1},{"id":"hhc-3636533","n":"Creative Mini Graffiti Board Keychain – Cute Cartoon Bag Pendant &amp; Reusable Drawing Tablet for Students, Kids &amp; Artists (Random Color)","cat":"books","cl":"Books & Stationery","e":"📚","cost":430.0,"price":949,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/08/WhatsApp-Image-2025-08-15-at-3.07.08-PM-1.jpeg","d":"Description:Unleash your creativity anytime, anywhere with this Creative Mini Graffiti Board Keychain– the perfect blend of fun, functionality, and style. More than just a keychain, this pocket-sized reusable drawing board lets you doodle, jot quick reminders,","s":5,"g":1,"c":1,"t":0,"m":1},{"id":"hhc-3764003","n":"Harry Potter Vinyl Sticker 3.5 Inches Waterproof Durable Strong Adhesive High Quality PVC Practical Choice For Fans Laptop Notebook And Bottle Decoration","cat":"books","cl":"Books & Stationery","e":"📚","cost":255.0,"price":599,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/18/5547b594eeb12f74e2068e71c8fb6019.jpg","d":"Harry Potter Vinyl Sticker Is A High Quality PVC Sticker Featuring The Iconic Silhouette With Lightning Bolt Scar And Glasses. Measuring approximately 3 to 3.5 inches, it is designed with long lasting color and durable material that resists fading. Waterproof ","s":5,"g":1,"c":1,"t":0,"m":1},{"id":"hhc-1522205","n":"Table with light and with music inside | Mini Art Drawing Board Leds Projector Light Toy Children Kids Painting Table Small Desk(Random Color)","cat":"pets","cl":"Pets","e":"🐾","cost":2165.0,"price":5000,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/05/2-3.webp","d":"Mini Art Drawing Board Led Projector Light Toy Children Kids Painting Table Small Desk Educational Learning Craft Painting ToolSame As Per PictureMini Art Drawing Board Led Projector Light Toy Children Kids Painting Table Small Desk Educational Learning Craft ","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-286035","n":"(pack of 6)Glowing Ball Toy - Super Led Water Ball Size 65mm - Glowing Elastic Ball Kids Toy Gift","cat":"pets","cl":"Pets","e":"🐾","cost":1070.0,"price":2500,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2023/02/g-7.webp","d":"Cartoon Fish Inside Auto Vibration Switch Glowing Elastic Ball Kids Toy Gift Specifications: Ball shape toy, with cartoon fish decor inside, cute and funny. Designed of auto vibration switch, just drop it on the floor or slightly bounce, it will star glowing. ","s":5,"g":1,"c":1,"t":0,"m":0},{"id":"hhc-1960608","n":"Flying Spinner Fidget Toys Flying Ball Toy Controllable Magic Ball Boomerang Flyorb Magic Drone Orb Fly Nova Child Gift Kids Toy (random color)","cat":"pets","cl":"Pets","e":"🐾","cost":1112.0,"price":2600,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2023/11/descriptionimage1S99d698f73bc84a0fa47a603626944b24b.webp","d":"【High-Tech Flying Orb Ball】Experience intelligent flight with our hand-controlled drone ball featuring a gyroscope and smart AI chip. It lights up with vibrant colors and offers a variety of flight routes, skills, and smooth flight modes, including boomerang e","s":5,"g":1,"c":1,"t":0,"m":0},{"id":"hhc-776039","n":"LCD Writing Tablet 10.5\" Inch  Multicolor Electronic Graphics Tablet Writing Board LCD Writing Pad Drawing Tablet Handwriting Paperless Notepad Graphic Board for Kids","cat":"pets","cl":"Pets","e":"🐾","cost":1154.0,"price":2700,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2023/05/j.jpg","d":"LCD writing board is a color LCD writing board, using advanced 10.5\"-inch LCD color screen, non-radiation, safe to use. The LCD writing board with rich colors and high resolution allows children to use their imagination and enjoy! The pressure-sensitive liquid","s":5,"g":1,"c":1,"t":0,"m":0},{"id":"hhc-1525381","n":"Mini Portable Karaoke Bluetooth Speaker with 2  Mike Audio Integrated Microphone Home Karaoke Wireless Bluetooth Speaker(Random Color)","cat":"other","cl":"Other","e":"📦","cost":4271.0,"price":9400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/05/7.webp","d":"Functions: card insertion\r\nApplicable scenario: mobile and portable\r\nHorn unit: single horn\r\nConnection mode: Bluetooth connection\r\nFrequency response range: others\r\nPower supply mode: built-in lithium battery\r\nChannel: 2\r\nPlayback duration: 6 hours\r\nExtended ","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-3251528","n":"Wi-Fi Router USB Cable for Power Bank-Sovo Router Cable 5v-12v | SRC-888","cat":"other","cl":"Other","e":"📦","cost":550.0,"price":1300,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/05/S00e8ec0493784006a9f23c87c59a783ek.jpg","d":"Product details of Wi-Fi Router USB Cable for Power Bank-Sovo Router Cable 5v-12v | SRC-888\r\n\r\n\r\n\r\n\r\nDetails:\r\n\r\nBrand : no brand\r\n\r\n \tModel : SRC-888\r\n \tOutput : 5v-12v\r\n \tConnector : USB\r\n \tMaterial : rubber\r\n\r\n\r\nDescription:\r\n\r\nUSB boost power cable can con","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-1682889","n":"2/4 pcs LED Strip Light  For Motorcycles, Cars Waterproof LED Light Universal Fitment","cat":"other","cl":"Other","e":"📦","cost":269.0,"price":599,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/06/WhatsApp-Image-2024-06-15-at-4.38.31-PM.jpeg","d":"Product details of LED Strip Light (2 Pcs) For Motorcycles, Cars Waterproof LED Light Universal Fitment\r\n&nbsp;\r\n\r\nUniversal Fitment: Designed to fit a wide range of vehicles, including cars, trucks, SUVs, motorcycles, and RVs, ensuring versatility and compati","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-3763752","n":"Premium Resistance Band Set For Home Workouts - 11 Piece Elastic Fitness Exercise Tubes With Carrying Pouch","cat":"other","cl":"Other","e":"📦","cost":1140.0,"price":2600,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/13/50be877a7c97a9e117c42b4477580742.mp4","d":"11 In 1 Natural Rubber Power Resistance Bands Exercise Belt Is A Complete Fitness Solution Designed For Strength Training And Flexibility. Made With durable natural rubber, these bands provide reliable resistance for a variety of exercises. The set includes mu","s":5,"g":1,"c":0,"t":1,"m":0},{"id":"hhc-3755887","n":"Children’s Slide Projector Torch With 1 Reels Slide | Dinosaur & Animal Patterns | Bedtime Night Light | Educational Toy","cat":"kids","cl":"Kids & Toys","e":"🧸","cost":410.0,"price":949,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/01/24/cc1f95d72c7a05c431adcf75b11247c2.mp4","d":"The Slide Projector Torch Projection Light is a fun and educational toy designed for children. It works as a flashlight and projector, displaying dinosaur and animal patterns to spark imagination and learning.Perfect for early education and bedtime storytellin","s":5,"g":1,"c":1,"t":1,"m":0},{"id":"hhc-3753926","n":"Kid’s Explorer Binoculars – 8x30 Optical Lens for Fun Learning & Outdoor Exploration | Portable, Kid-Friendly Mini Binoculars for Nature Trips, Bird Watching, Games & Travel Adventures","cat":"kids","cl":"Kids & Toys","e":"🧸","cost":831.0,"price":2000,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/11/27/7ad15dbcf8b926b91fc82ab1405fbbc5.png","d":"Let young minds explore the world with excitement! The Kid’s Explorer Binoculars feature an 8x30 magnification lens, offering clear and sharp viewing that makes outdoor discovery more fun and interactive. Their lightweight, child-friendly design ensures easy h","s":5,"g":0,"c":0,"t":1,"m":1},{"id":"hhc-3756811","n":"3PCS Rattle Suction Baby Toys Set Fun Sensory Teether Toys For Infants And Toddlers","cat":"kids","cl":"Kids & Toys","e":"🧸","cost":1027.0,"price":2400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/03/06/a97a651172e57440051ccb7c20ad10a8.png","d":"3PCS Rattle Suction Baby Toys Set Is Perfect For Infants And Toddlers To Enjoy Safe And Fun Playtime. Each Toy Features A Colorful Rattle And Suction Cup Base, Allowing It To Be Attached Easily To High Chairs, Strollers, Tables, Or Cribs. These Toys Help Stimu","s":5,"g":1,"c":0,"t":0,"m":1},{"id":"hhc-3284481","n":"Baby Solid Baby Fruit Pacifier Fresh Fruit Feeder Infant Teething Toy Nibbler Teether Pacifier Safe Silicone Pacifier (random color)","cat":"kids","cl":"Kids & Toys","e":"🧸","cost":157.0,"price":349,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2022/10/0c738697c4a2e5d3e1e0cb8f7ee47abd.jpg","d":"Food Feeder Pacifier can be used as a Teether.\r\n \tMaterial: BPA free Silicone, more natural and comfortable for the baby using.\r\n \tSoft pouch with small holes for easy feeding. Allow your kid to eat fresh food without the risk of choking. Simply put fruit, veg","s":5,"g":1,"c":0,"t":0,"m":1},{"id":"hhc-3754260","n":"Charle Thailand Original Perfume – 22ml Long-Lasting Fragrance, Compact Bottle for Daily Wear & Travel","cat":"gifts","cl":"Events & Gifting","e":"🎁","cost":690.0,"price":1600,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/10/a7e1bea636fb59781a146e091ebfb84d.png","d":"The Charle Thailand Original Perfume (22ml) delivers a refreshing and elegant fragrance in a convenient compact size. Designed for daily wear, parties, or travel, this perfume offers long-lasting freshness and confidence with every spray. Its sleek and portabl","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3754264","n":"Trinity Thailand Original Perfume – 22ml Long-Lasting Fragrance, Compact Bottle for Daily Wear & Travel","cat":"gifts","cl":"Events & Gifting","e":"🎁","cost":690.0,"price":1600,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/10/1a036880f49ca096f6e8c207ab77d75a.png","d":"The Trinity Thailand Original Perfume (22ml) delivers a refreshing and elegant fragrance in a convenient compact size. Designed for daily wear, parties, or travel, this perfume offers long-lasting freshness and confidence with every spray. Its sleek and portab","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3754348","n":"Afnan 9PM Perfume – Unisex EDP 100ml Black, Long-Lasting Elegant Fragrance for Men & Women","cat":"gifts","cl":"Events & Gifting","e":"🎁","cost":971.0,"price":2300,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/12/43c2310031f546553652d4d32f68227a.png","d":"The Afnan 9PM Perfume for Unisex (EDP, 100ml, Black) is a sophisticated fragrance crafted for both men and women. With its elegant blend of notes, it delivers a long-lasting scent that enhances confidence and style. Perfect for evening wear, parties, or daily ","s":5,"g":0,"c":0,"t":1,"m":1},{"id":"hhc-3754349","n":"Afnan 9PM Perfume – Unisex EDP 100ml Blue, Long-Lasting Elegant Fragrance for Men & Women","cat":"gifts","cl":"Events & Gifting","e":"🎁","cost":831.0,"price":2000,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/12/12/1fce3e057e8e3e1f6a075580c3fd97a4.png","d":"The Afnan 9PM Perfume for Unisex (EDP, 100ml, Blue) is a sophisticated fragrance crafted for both men and women. With its refined blend of notes, it delivers a long-lasting scent that enhances confidence and style. Perfect for evening wear, parties, or daily u","s":5,"g":0,"c":0,"t":1,"m":1},{"id":"hhc-2324029","n":"High-power Led Torch Light Rechargeable Flashlight And Multifunctional Tactical Hammer &amp; Power Bank To Charge the Phone With Box~ 3000 mAh (random Color)","cat":"tools","cl":"Tools & DIY","e":"🔧","cost":488.0,"price":1100,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/11/WhatsApp-Image-2024-11-06-at-5.44.38-PM.jpeg","d":"Discretion:USB Charging Super Bright LED Flashlight With Safety Hammer Side Light Torch Portable Work Lights Outdoor Adventure LightingVersatile Illumination: Adapt to various lighting needs with spotlight, floodlight, and strobe modes. Rechargeable Convenienc","s":5,"g":1,"c":1,"t":1,"m":1},{"id":"hhc-2105345","n":"Quickar Power bank 10,000 mah","cat":"tools","cl":"Tools & DIY","e":"🔧","cost":2867.0,"price":6400,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/09/IMG-20240928-WA0004.jpg","d":"Quicker Digital Power Bank\r\n \tSmall Beautiful Design\r\n \tEasy to Carry\r\n \tHigh-Quality Li-Polymer Battery\r\n \t2.0A Fast Charging\r\n \t2 USB Ports | 2 devices can be charged simultaneously\r\n \tIt can be used for Mobile Phones, MP3 Players, Pads, and other similar ap","s":5,"g":1,"c":0,"t":1,"m":1},{"id":"hhc-3763080","n":"Refillable Mini Perfume Spray Bottle Spray Atomizer 5 Ml | Portable, Leak-Proof, And Stylish (Random Color)","cat":"tools","cl":"Tools & DIY","e":"🔧","cost":194.0,"price":449,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/08/01/7ad7c6ce3f6a3710e5ac3392b649b47f.jpeg","d":"Refillable Mini Perfume Spray Bottle Spray Atomizer 5 Ml | Portable, Leak-Proof, And Stylish (Random Color)Mini Perfume Refillable Travel AtomizerThe Mini Perfume Refillable Atomizer is a travel-friendly and durable portable perfume spray bottle designed for c","s":5,"g":0,"c":1,"t":1,"m":1},{"id":"hhc-3752356","n":"3 in 1 Portable Wireless Vacuum Cleaner – High Power Suction, Air Pump & Duster for Home, Car & Laptop","cat":"tools","cl":"Tools & DIY","e":"🔧","cost":777.0,"price":1800,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/09/27/cf37eeb43e066cc491ec950bbac2c6fb.mp4","d":"3 In 1 Portable Vacuum Cleaner- Durable Wireless Vacuum -Duster Blower Air Pump- High Power Strong Suction Vacuum Cleaner For Home, Laptop, Vehicle Interior CleanerProduct DetailsPowerful Cordless Air Dusterair duster is proud of its capacity to produce a powe","s":5,"g":1,"c":0,"t":0,"m":1},{"id":"hhc-2262828","n":"Graceful EAU DE Perfume For Women - 100ml","cat":"islamic","cl":"Islamic & Cultural","e":"🕌","cost":901.0,"price":2100,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2024/11/59d5d976af27cdf7a16753ec89b8b5bb.jpg_720x720q80.jpg_.webp","d":"Product Details of Graceful Perfume For Women - 100ml Product Name: Graceful Perfume For Women - 100mlFragrance Type: Perfume for womenBottle Size: 100mlScent Category: Graceful and feminineLong-lasting: Designed to provide a long-lasting fragrancePackaging: T","s":5,"g":0,"c":0,"t":1,"m":1},{"id":"hhc-3756040","n":"Umrah Saving Box | 210000 Umrah Saving Gift Wooden Box | Wooden Umrah Saving Box (Unassembled)","cat":"islamic","cl":"Islamic & Cultural","e":"🕌","cost":280.0,"price":649,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/01/28/ee3124068f5b90af1a66cc7896ce52ec.jpg","d":"Umrah Saving Box is a meaningful way to save for your sacred journey. Designed with a 210,000 saving goal, this wooden box encourages disciplined savings. Ideal as a thoughtful gift, it comes unassembled for easy storage, simple setup, and long-lasting use.","s":5,"g":1,"c":1,"t":0,"m":0},{"id":"hhc-3761285","n":"Digital Finger Counter LED Electronic Tasbeeh & Tally Counter 99999 Counts | Random Color","cat":"islamic","cl":"Islamic & Cultural","e":"🕌","cost":198.0,"price":499,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/07/02/439c0681d59adcda538d0543b08f1fa2.jpeg","d":"Digital Finger Counter LED Electronic Tasbeeh &amp; Tally Counter Is A Practical And Versatile Device Designed For Easy Counting. With A Clear LED/LCD Display, It Counts From 0 To 99,999 And Features A One-Touch Counting Button Along With A Reset Option For Qu","s":5,"g":1,"c":0,"t":0,"m":0},{"id":"hhc-3756432","n":"Digital Tasbeeh Finger Counter With Reset And Led Indicator Ring Tally Counter Electronic Tasbih SXH5136 (Random Color)","cat":"islamic","cl":"Islamic & Cultural","e":"🕌","cost":143.0,"price":349,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/02/18/76a1b3d70be0e6208afa48a6164a9f90.png","d":"Digital Tasbeeh Finger Counter Model SXH5136 Designed For Easy And Convenient Counting. Features Clear Digital Display With Dedicated Reset Button And LED Indicator. Compact Design With Finger Ring Strap For Comfortable Use. Lightweight And Portable Size Suita","s":5,"g":1,"c":0,"t":0,"m":0},{"id":"hhc-3755341","n":"BlissMints Gum Tablets - Assorted Fruit & Spearmint Flavors | 12-Piece Pack for Fresh Breath | Banana, Mango, Strawberry","cat":"groceries","cl":"Groceries","e":"🛒","cost":2081.0,"price":4200,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/01/08/4ff49f664efc42d19467f837d02cada5.mp4","d":"Experience a multi-flavored approach to oral freshness with BlissMints Gum Tablets. This assorted collection is perfect for those who enjoy variety, offering a selection of sweet tropical fruits like Mango and Banana, classic Strawberry, and the cooling sensat","s":5,"g":1,"c":0,"t":0,"m":0},{"id":"hhc-3757016","n":"Pizza Platter – Durable Serving Tray for Pizza, Snacks & Appetizers | Kitchen & Dining Essential","cat":"groceries","cl":"Groceries","e":"🛒","cost":971.0,"price":2000,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/03/18/2f3389aea63c800f88a8455f2eea67d6.jpeg","d":"Serve your favorite meals in style with this premium pizza platter, designed for both everyday use and special occasions. Made from durable, high-quality material, this platter provides a sturdy and reliable surface for serving pizza, burgers, sandwiches, snac","s":5,"g":0,"c":1,"t":0,"m":1},{"id":"hhc-3752762","n":"Sunflower Seeds Without Shell | 100% Natural Peeled Seeds | Rich In Protein, Fiber, And Healthy Fats For Snacking, Baking, And Cooking","cat":"groceries","cl":"Groceries","e":"🛒","cost":445.0,"price":899,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2025/10/14/95d685e28918267e97d6ffe6cd8c01b9.png","d":"DescriptionSunflower Seeds Without Shell | 100% Natural Peeled Seeds | Rich In Protein, Fiber, And Healthy Fats For Snacking, Baking, And CookingExperience The Pure Goodness Of 100% Natural Sunflower Seeds Without Shell. These Peeled Seeds Are Loaded With Prot","s":5,"g":1,"c":0,"t":0,"m":0},{"id":"hhc-3756860","n":"Premium Aluminium Foil Sheet – Food Grade Kitchen Foil Roll for Cooking, Baking, BBQ & Food Wrapping – 2 Meter","cat":"groceries","cl":"Groceries","e":"🛒","cost":298.0,"price":599,"img":"https://hhcnewapp.blr1.cdn.digitaloceanspaces.com/uploads/2026/03/09/2fdf6ea71ad38a6170104fd23b4773a2.jpg","d":"Premium Aluminium Foil Sheet ek multi-purpose kitchen product hai jo cooking, baking, grilling aur food storage ke liye widely use hota hai. Yeh high quality food-grade aluminium se banaya gaya hai jo heat resistant aur safe hota hai.Is foil ka use aap roti, s","s":5,"g":0,"c":0,"t":0,"m":1}];

/* ============================================================
   RUNTIME SECURITY GUARD  (added 2026-10-28)

   Why: the owner's browser was hit by a ClickFix / fake Cloudflare Turnstile
   popup that tried to get a Windows command pasted into Win+R. The full repo
   and git-history sweep found NO malicious code here (see INCIDENT.md), so
   this is not a bug fix - it is a tripwire. If anyone ever does manage to
   inject a script, frame or clipboard payload into this page, it is refused,
   logged to nukto.security (visible on the admin dashboard) and shouted about
   in the console instead of running quietly.

   Three layers, zero third-party code:
     1. hostGuard()          - the app only runs on domains we own or preview on.
     2. startInjectionWatch()- MutationObserver over <head>/<body>: any injected
                               <script>/<iframe>/<object>/<embed>/<base> pointing
                               outside the allow-list is removed + reported.
     3. safeCopyText() + lockClipboard()
                             - the ONLY way this app touches the clipboard, and
                               it refuses anything shaped like a Windows command
                               (cmd /d /q /c, powershell, wscript, LOCALAPPDATA,
                               backslash paths, .vbs ...).
   ============================================================ */

/* --- allow-list. Owner: add a domain here when you attach one in Vercel. --- */
const NUKTO_HOST_SUFFIXES = ["nukto.shop", "vercel.app", "e2b.app", "dpdns.org"];
const NUKTO_HOST_EXACT = ["localhost", "127.0.0.1", "[::1]", "0.0.0.0"];
/* Media/API hosts the shop legitimately talks to (see CSP in vercel.json). */
const NUKTO_SRC_SUFFIXES = NUKTO_HOST_SUFFIXES.concat(["supabase.co", "digitaloceanspaces.com", "b-cdn.net"]);
/* The ClickFix payload shape: a Windows launcher smuggled as text. */
const NUKTO_CMD_PATTERN = /(cmd\s*(\/[dqc]|\.exe)|powershell|pwsh\b|wscript|cscript|mshta|regsvr32|certutil|bitsadmin|schtasks|rundll32|%localappdata%|%appdata%|user data|createobject|\bvbs\b|start-process|invoke-expression|\biex\b|\\system32\\|\.\.\\)/i;

function nuktoHost(){
  try { return String((typeof location !== "undefined" && location.hostname) || "").toLowerCase(); }
  catch(e){ return ""; }
}
function nuktoHostAllowed(h){
  h = (h === undefined || h === null) ? nuktoHost() : String(h).toLowerCase();
  if(!h) return true;                                     // non-browser (node test harness)
  if(NUKTO_HOST_EXACT.indexOf(h) >= 0) return true;
  if(/^(\d{1,3}\.){3}\d{1,3}$/.test(h)) return true;      // any IP = local / LAN preview
  if(h.indexOf(".local") === h.length - 6 || h.indexOf(".internal") === h.length - 9) return true;
  return NUKTO_HOST_SUFFIXES.some(function(sfx){ return h === sfx || h.slice(-(sfx.length + 1)) === "." + sfx; });
}

/* --- security event log: newest 25, rendered on the admin dashboard --- */
function reportSecurity(kind, detail){
  const line = new Date().toISOString() + " · " + kind + " · " + String(detail == null ? "" : detail).slice(0, 240);
  try { console.error("[NUKTO GUARD] " + line); } catch(e){}
  try {
    const log = store.get("nukto.security", []) || [];
    log.unshift(line);
    store.set("nukto.security", log.slice(0, 25));
  } catch(e){}
  return line;
}

/* --- 1. host guard ------------------------------------------------------- */
function hostGuard(){
  const h = nuktoHost();
  if(nuktoHostAllowed(h)) return true;
  reportSecurity("host-refused", "served from '" + (h || "?") + "', which is not an owned domain");
  try {
    const app = (typeof $id === "function") ? $id("app") : null;
    if(app && "innerHTML" in app){
      app.innerHTML =
        '<div class="card" style="max-width:660px;margin:14vh auto;padding:30px;text-align:center">' +
        '<div style="font-size:40px" aria-hidden="true">🛑</div>' +
        '<h2 style="margin:.25em 0 .4em">This copy of the store is not official</h2>' +
        '<p class="muted">The app refused to run on <b>' + esc(h || "an unknown host") + '</b>. Official domains for ' +
        esc(STORE_NAME) + ' are <b>' + esc(BRAND.domain) + '</b>, <b>www.' + esc(BRAND.domain) + '</b> and <b>*.vercel.app</b>. ' +
        'Do not enter an address, card detail or advance payment on this page.</p>' +
        '<p class="muted" style="font-size:13px">Owner: agar yeh aapka apna naya domain hai, to <code>app.js</code> ke top par ' +
        '<code>NUKTO_HOST_SUFFIXES</code> mein add kar dein.</p></div>';
    }
  } catch(e){}
  return false;
}

/* --- 2. injection watcher ------------------------------------------------ */
function nuktoSrcAllowed(src){
  src = String(src == null ? "" : src).trim();
  if(!src) return true;                                   // inline block: CSP governs that
  if(/^(javascript|vbscript|data|blob|file):/i.test(src)) return false;   // never legitimate here
  /* Everything else is resolved against the page URL, so a protocol-relative
     "//evil.tld/x.js" is judged by its real host instead of sneaking through
     as "relative". A genuine same-origin/relative src resolves to our own host. */
  const base = (typeof location !== "undefined" && location.href) ? location.href : "https://nukto.shop/";
  let host = "";
  try { host = new URL(src, base).hostname.toLowerCase(); }
  catch(e){ return false; }
  if(!host || host === nuktoHost()) return true;
  if(NUKTO_HOST_EXACT.indexOf(host) >= 0 || /^(\d{1,3}\.){3}\d{1,3}$/.test(host)) return true;  // local dev
  if(host.indexOf(".local") === host.length - 6) return true;
  return NUKTO_SRC_SUFFIXES.some(function(sfx){ return host === sfx || host.slice(-(sfx.length + 1)) === "." + sfx; });
}
function startInjectionWatch(){
  if(typeof MutationObserver === "undefined") return;
  const doc = (typeof document !== "undefined") ? document : null;
  if(!doc || !doc.documentElement) return;
  const SUSPECT = /^(SCRIPT|IFRAME|OBJECT|EMBED|FRAME|BASE)$/i;
  function check(n){
    try {
      if(!n || !n.tagName || !SUSPECT.test(n.tagName)) return;
      const tag = String(n.tagName).toUpperCase();
      const src = (n.getAttribute && (n.getAttribute("src") || n.getAttribute("href") || n.getAttribute("data"))) || "";
      let bad = null;
      if(!nuktoSrcAllowed(src)) bad = tag.toLowerCase() + " -> " + (src || "(no src)");
      else if(tag === "SCRIPT"){
        const txt = String(n.textContent || "");
        if(NUKTO_CMD_PATTERN.test(txt)) bad = "inline script contains a Windows launcher pattern";
        else if(/\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(|atob\s*\(|importScripts\s*\(/.test(txt)) bad = "inline script uses a dynamic-code pattern";
      }
      if(!bad) return;
      try { if(n.remove) n.remove(); else if(n.parentNode) n.parentNode.removeChild(n); } catch(e){}
      reportSecurity("injection-blocked", bad);
    } catch(e){}
  }
  try {
    const mo = new MutationObserver(function(muts){
      for(let i = 0; i < muts.length; i++){
        const added = muts[i].addedNodes || [];
        for(let j = 0; j < added.length; j++) check(added[j]);
      }
    });
    [doc.head, doc.documentElement, doc.body].forEach(function(t){
      if(t) { try { mo.observe(t, { childList: true, subtree: true }); } catch(e){} }
    });
    try { doc.querySelectorAll("script,iframe,object,embed,base").forEach(check); } catch(e){}
  } catch(e){}
}

/* --- 3. clipboard guard -------------------------------------------------- */
function safeCopyText(txt){
  const s = String(txt == null ? "" : txt);
  if(NUKTO_CMD_PATTERN.test(s)){
    reportSecurity("clipboard-refused", "blocked a copy that looked like a command: " + s.slice(0, 140));
    try { toast("Copy blocked — yeh text ek Windows command jaisa lagta hai."); } catch(e){}
    return false;
  }
  try {
    if(typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText){
      const pr = navigator.clipboard.writeText(s);
      if(pr && pr.catch) pr.catch(function(){});
      return true;
    }
  } catch(e){}
  try {                                                   // legacy fallback, same content only
    const ta = document.createElement("textarea");
    ta.value = s; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand && document.execCommand("copy");
    document.body.removeChild(ta);
    return !!ok;
  } catch(e){ return false; }
}
/* Hard assertion: even code we did not write cannot put a command on the clipboard. */
function lockClipboard(){
  try {
    if(typeof navigator === "undefined" || !navigator.clipboard || !navigator.clipboard.writeText) return;
    const orig = navigator.clipboard.writeText.bind(navigator.clipboard);
    const wrapped = function(txt){
      const s = String(txt == null ? "" : txt);
      if(NUKTO_CMD_PATTERN.test(s)){
        reportSecurity("clipboard-refused", "raw navigator.clipboard.writeText blocked: " + s.slice(0, 140));
        return Promise.reject(new Error("NUKTO GUARD: refused a command-shaped clipboard write"));
      }
      return orig(s);
    };
    try { navigator.clipboard.writeText = wrapped; }
    catch(e){
      try { Object.defineProperty(navigator.clipboard, "writeText", { value: wrapped, writable: true, configurable: true }); }
      catch(e2){}
    }
  } catch(e){}
}

/* ===========================================================
   MANESH KUMAR COMMISSION AGENT  —  data-driven storefront + admin
   Products come from catalog.js (window.NUKTO_CATALOG — legacy data var, kept
   so the 18 MB catalog file does not have to be rewritten on a rebrand).
   If catalog.js did not load (e.g. offline preview), we fall
   back to the inline FALLBACK sample so the demo still works.
   ============================================================ */

/* ---------- BRAND CONSTANTS (single source of truth) ----------
   Business name, domain and support mailbox live here so a future rename is a
   three-line change instead of a 500-place find/replace. The storefront reads
   `settings.*` (admin-editable); these are the factory defaults AND the values
   the rebrand self-heal below forces onto devices that cached the old brand. */
/* ---------- TWO BRANDS, ONE CODEBASE, ONE DATABASE ----------
   The same repository + the same Supabase project serve two storefronts:
     * nukto.shop / www.nukto.shop            -> brand "nukto"  (Lemon edition)
     * every other host (dpdns, vercel.app…)  -> brand "mkca"  (Sand/Terracotta)
   The brand is chosen by HOSTNAME, so nukto.shop never shows a Manesh Kumar
   string and this site never shows a Nukto string. Everything customer-facing
   (name, short name, tagline, e-mail, canonical domain, wallet label, theme
   set) comes from this table; products, orders, customers, admins and settings
   stay shared in the database exactly as before.
   Add a domain to BRAND_HOSTS when the owner attaches one in Vercel. */
const BRAND_HOSTS = { nukto: ["nukto.shop", "www.nukto.shop"] };
function detectBrand(){
  const h = nuktoHost();
  if(!h) return (typeof document !== "undefined" && document.documentElement &&
                 document.documentElement.getAttribute("data-brand") === "nukto") ? "nukto" : "mkca";
  return (BRAND_HOSTS.nukto.indexOf(h) >= 0) ? "nukto" : "mkca";
}
const BRANDS = {
  nukto: { key:"nukto", name:"Nukto.Shop", short:"Nukto", tagline:"Shop Smart. Live Better.",
           domain:"nukto.shop", email:"support@nukto.shop", wallet:"Nukto Wallet",
           address:"Pakistan", defaultTheme:"lemon", darkThemes:["charcoal","dark"],
           logo:"logo-nukto.svg", bag:"img/bag-nukto.svg",
           wordMain:"NUKTO", wordSub:"SHOP SMART · LIVE BETTER",
           eyebrow:"Online Store · Pakistan", heroLine:"Shop smart, live better.",
           hero:"" },
  mkca:  { key:"mkca", name:"Manesh Kumar Commission Agent", short:"MK Commission Agent",
           tagline:"Socho · Dekho · Kharido — Bharosay Ke Saath",
           domain:"maneshkumarcommissionagent.dpdns.org",
           email:"support@maneshkumarcommissionagent.dpdns.org", wallet:"MK Wallet",
           address:"Sanghar, Sindh, Pakistan", defaultTheme:"sand", darkThemes:["ink","dark"],
           logo:"logo-mkca.svg", bag:"img/bag-mkca.svg",
           wordMain:"MANESH KUMAR", wordSub:"COMMISSION AGENT",
           eyebrow:"Commission Agent · Pakistan", heroLine:"سوچو، دیکھو، خریدو",
           hero:"img/hero-mkca.jpg" },
};
const BRAND = BRANDS[detectBrand()];
const STORE_NAME    = BRAND.name;
const STORE_SHORT   = BRAND.short;
const SITE_DOMAIN   = BRAND.domain;
const SITE_URL      = "https://" + SITE_DOMAIN;
const SUPPORT_EMAIL = BRAND.email;
const WALLET_NAME   = BRAND.wallet;

/* ---------- Settings (with fixed delivery charge, admin-editable) ---------- */
const DEFAULT_SETTINGS = {
  storeName:STORE_NAME,
  tagline:"Socho · Dekho · Kharido — Bharosay Ke Saath",
  supportEmail:SUPPORT_EMAIL,
  phone:"03420286170",
  whatsapp:"923420286170",
  easypaisa:"03420286170",
  jazzcash:"03420286170",
  deliveryFee:199,          // FLAT delivery charge on EVERY order (owner 2026-12-22: COD ho ya Easypaisa/JazzCash — har order par Rs.199; city-wise list baad mein aayegi)
  deliveryFreeAbove:0,      // free delivery above this amount (0 = never)
  deliveryZones:[],         // empty = DEFAULT_DELIVERY_ZONES (city/province wise rates)
  deliveryNote:"📦 Delivery nationwide",
  freeDeliveryMsg:"🚚 Delivery nationwide",
  codAdvancePct:20,         // COD orders confirm only after this % advance is paid
  codEnabled:true,          // Cash on Delivery on/off
  codNote:"Cash on Delivery — 20% advance payment zaroori hai, warna order confirm nahi hoga",
  salePct:0,
  banner:"Easy returns within 48 hours · 24/7 WhatsApp support · secure advance payment",
};
/* ---------- Coupons (admin-manageable; full marketing system) ---------- */
// No public coupon ships with the build any more. Codes used to be hard-coded here
// (MKCA10 / WELCOME15 / NEW2000 / EID50), which meant every visitor could read a working
// discount out of the source. The admin now creates codes deliberately in Admin → Coupons.
const DEFAULT_COUPONS = [];

/* ---------- storage helper (declared early so overrides can use it) ---------- */
// IMPORTANT: set() used to swallow every error. When localStorage filled up, admin
// edits and the signed-in user were silently dropped on reload — which looked like
// "admin changes don't apply" and "it asks me to create an account again".
// Now every write reports success, failures are counted, and the UI says so.
/* ---------- LEGACY STORAGE KEYS — DO NOT RENAME ----------
   Browser storage keys stay `nukto.*` and the Supabase tables stay `nukto_*`
   ON PURPOSE. They are internal identifiers a customer never sees, and the
   live database is keyed on them: renaming would orphan every existing cart,
   order, wallet balance and login on every device that ever visited the shop.
   The *brand* is now Manesh Kumar Commission Agent everywhere a human looks.

   The one-time copy below (nukta.* -> nukto.*) is from the earlier rename and
   must keep running so the oldest customers' data stays reachable. */
(function migrateNuktaKeys(){
  try{
    if(localStorage.getItem("nukto.keyMigration")==="1") return;
    const old=[];
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(k && k.indexOf("nukta.")===0) old.push(k);
    }
    old.forEach(function(k){
      const nk="nukto."+k.slice(6);
      if(localStorage.getItem(nk)===null){
        try{ localStorage.setItem(nk, localStorage.getItem(k)); }catch(e){}
      }
    });
    localStorage.setItem("nukto.keyMigration","1");
  }catch(e){}
})();
let _storeFail = 0, _storeWarned = false;
const store = {
  get(k,d){ try{return JSON.parse(localStorage.getItem(k)) ?? d}catch(e){return d} },
  set(k,v){
    try{ localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch(e){
      _storeFail++;
      if(!_storeWarned){
        _storeWarned = true;
        console.error("localStorage write failed for", k, e);
        try{ toast("⚠️ Browser storage is full — changes will NOT be saved. Clear old data in Settings."); }catch(_){}
      }
      return false;
    }
  },
  del(k){ try{ localStorage.removeItem(k); return true; }catch(e){ return false; } },
  // how many bytes this origin is currently using (best effort, for the admin panel)
  bytes(){
    let n=0;
    try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); n+=(k.length+(localStorage.getItem(k)||"").length); } }catch(e){}
    return n*2; // UTF-16
  }
};
const $id = s => document.getElementById(s);

/* ---------- THEME ENGINE — LEMON EDITION (owner's final ruling) ----------
   "jahan charcoal black tha wahan LEMON · letters CHARCOAL BLACK ·
    pictures + videos ke borders ELECTRIC LAVENDER · design lavender se attractive"

   lemon    (default) — lemon field, white cards, charcoal letters, lavender media frames
   charcoal (night)   — charcoal field, lemon + lavender accents, white letters
   offwhite (calm)    — soft off-white field for long browsing sessions

   Winter Mode is a SEPARATE switch (snowfall + frost accents) that layers on any
   look. Both choices persist in localStorage and are re-applied before first paint
   by the head bootstrap, so a reload never flashes the wrong palette. */
const LEMON_VARS = {
  "--primary":"#A78BFA","--primary-d":"#6D4AFF","--primary-l":"#F0EAFF",
  "--emerald":"#A78BFA","--emerald-d":"#6D4AFF","--emerald-l":"#F0EAFF",
  "--bg":"#DFFF00","--card":"#FFFFFF","--ink":"#242424","--ink2":"#3F3F46","--muted":"#6B6B73",
  "--err":"#C02626","--ok":"#157F3D","--warn":"#9A5B00","--line":"rgba(36,36,36,.16)",
  "--teal":"#7C5CFA","--amber":"#9A6A00","--rose":"#D61F4E","--indigo":"#6D4AFF",
  "--gold":"#A78BFA","--gold-d":"#6D4AFF","--gold-l":"#F0EAFF",
  "--pimg-bg":"#F5F1FF","--shadow":"0 10px 30px rgba(36,36,36,.14)",
  "--grad-brand":"linear-gradient(115deg,#FBF9FF 0%,#DDD6FE 24%,#A78BFA 62%,#C4B5FD 100%)",
  "--grad-lav":"linear-gradient(135deg,#C4B5FD 0%,#A78BFA 45%,#7C5CFA 100%)",
  "--grad-gold":"linear-gradient(135deg,#F6FF85 0%,#DFFF00 48%,#C7E600 100%)",
  "--grad-lemon":"linear-gradient(135deg,#F6FF85 0%,#DFFF00 48%,#C7E600 100%)"
};
const CHARCOAL_VARS = Object.assign({}, LEMON_VARS, {
  "--primary":"#A78BFA","--primary-d":"#C4B5FD","--primary-l":"#332B4D",
  "--emerald":"#A78BFA","--emerald-d":"#C4B5FD","--emerald-l":"#332B4D",
  "--bg":"#242424","--card":"#2E2E2E","--ink":"#FFFFFF","--ink2":"#DCDCE1","--muted":"#A1A1AA",
  "--err":"#F87171","--ok":"#4ADE80","--warn":"#FBBF24","--line":"rgba(255,255,255,.16)",
  "--teal":"#A78BFA","--amber":"#FBBF24","--rose":"#FB7185","--indigo":"#A78BFA",
  "--gold":"#DFFF00","--gold-d":"#DFFF00","--gold-l":"#333A1A",
  "--pimg-bg":"#2A2A33","--shadow":"0 10px 30px rgba(0,0,0,.5)",
  "--grad-brand":"linear-gradient(115deg,#2A2A2A 0%,#4C1D95 34%,#7C3AED 70%,#A78BFA 100%)"
});
const OFFWHITE_VARS = Object.assign({}, LEMON_VARS, {
  "--bg":"#F7F7F2","--card":"#FFFFFF","--pimg-bg":"#F5F1FF",
  "--shadow":"0 10px 30px rgba(36,36,36,.10)"
});
/* ---------- brand: Manesh Kumar Commission Agent (Concept C) ----------
   Warm Sand field + Ink header/text + Terracotta actions + off-white cards.
   Mirrors brand-mkca.css, which supplies the same tokens before first paint. */
const SAND_VARS = {
  "--primary":"#C1553B","--primary-d":"#A8442E","--primary-l":"#F7E3DC",
  "--emerald":"#2F6B4F","--emerald-d":"#245440","--emerald-l":"#E3EFE8",
  "--bg":"#F6EFE6","--card":"#FFFDF9","--ink":"#1B1B1B","--ink2":"#3A3532","--muted":"#8A7B6C",
  "--err":"#B3261E","--ok":"#1E7A46","--warn":"#8A5300","--line":"rgba(27,27,27,.14)",
  "--teal":"#3E7C8C","--amber":"#8A5300","--rose":"#B23A5A","--indigo":"#4A5A8C",
  "--gold":"#B87333","--gold-d":"#96591F","--gold-l":"#F3E4D3",
  "--pimg-bg":"#EFE6D8","--shadow":"0 10px 30px rgba(60,42,24,.12)",
  "--grad-brand":"linear-gradient(115deg,#FBF7EF 0%,#F0E2CE 30%,#E4C9AC 68%,#C1553B 130%)",
  "--grad-lav":"linear-gradient(135deg,#E8CDB4 0%,#C1553B 60%,#8F3A24 100%)",
  "--grad-gold":"linear-gradient(135deg,#F3E4D3 0%,#D9A05B 55%,#B87333 100%)",
  "--grad-lemon":"linear-gradient(135deg,#FBF7EF 0%,#F0E2CE 55%,#E4C9AC 100%)",
  "--media-ring":"1px solid rgba(193,85,59,.35)","--media-glow":"0 0 0 4px rgba(193,85,59,.14)"
};
const INK_VARS = Object.assign({}, SAND_VARS, {
  "--primary":"#E0704F","--primary-d":"#F08A6B","--primary-l":"#3A241D",
  "--emerald":"#7FB79A","--emerald-d":"#A9D3BE","--emerald-l":"#1E2E26",
  "--bg":"#171513","--card":"#242120","--ink":"#F4EFE9","--ink2":"#DCD3C9","--muted":"#A89C90",
  "--err":"#F28B82","--ok":"#7BD8A4","--warn":"#F2C063","--line":"rgba(255,255,255,.14)",
  "--teal":"#8FC4D4","--amber":"#F2C063","--rose":"#F09BB4","--indigo":"#A9B6DE",
  "--gold":"#D9A05B","--gold-d":"#E8BE8C","--gold-l":"#33261A",
  "--pimg-bg":"#2A2624","--shadow":"0 10px 30px rgba(0,0,0,.5)",
  "--grad-brand":"linear-gradient(115deg,#242120 0%,#4A2C20 40%,#8F3A24 78%,#E0704F 115%)",
  "--media-ring":"1px solid rgba(224,112,79,.45)","--media-glow":"0 0 0 4px rgba(224,112,79,.18)"
});
const LINEN_VARS = Object.assign({}, SAND_VARS, {
  "--bg":"#FAF6EE","--card":"#FFFFFF","--pimg-bg":"#F2EBDF",
  "--shadow":"0 10px 30px rgba(60,42,24,.09)"
});
const NUKTO_THEMES = {
  lemon:    { name:"🍋 Lemon (default)", bg:"#DFFF00", dark:false, vars:LEMON_VARS },
  charcoal: { name:"🌑 Charcoal Night",  bg:"#242424", dark:true,  vars:CHARCOAL_VARS },
  offwhite: { name:"🤍 Soft Off-White",  bg:"#F7F7F2", dark:false, vars:OFFWHITE_VARS },
};
const MKCA_THEMES = {
  sand:  { name:"🏜️ Warm Sand (default)", bg:"#F6EFE6", dark:false, vars:SAND_VARS },
  ink:   { name:"🌑 Ink Night",            bg:"#171513", dark:true,  vars:INK_VARS },
  linen: { name:"🤍 Linen",                bg:"#FAF6EE", dark:false, vars:LINEN_VARS },
};
const THEMES = (BRAND.key === "nukto") ? NUKTO_THEMES : MKCA_THEMES;
// Devices that saved an older look (royal/violet/dark/…) resolve onto the new house
// themes instead of falling back to an unknown key.
let themeKey = BRAND.defaultTheme;
let winterMode = false;
const THEME_ALIASES = { royal:"lemon", orange:"lemon", violet:"lemon", confident:"lemon",
  trust:"lemon", premium:"lemon", fresh:"lemon", warm:"lemon", dark:"charcoal", white:"offwhite" };
function themeObj(){ return THEMES[themeKey] || THEMES[BRAND.defaultTheme]; }
function resolveThemeKey(k){ k=String(k||""); k=THEME_ALIASES[k]||k; return THEMES[k]?k:BRAND.defaultTheme; }
function applyTheme(k){
  if(k) themeKey = resolveThemeKey(k);
  const t = themeObj();
  const el = (typeof document!=="undefined") ? document.documentElement : null;
  const body = (typeof document!=="undefined") ? document.body : null;
  if(el){
    el.setAttribute("data-theme", themeKey);
    for(const [prop,val] of Object.entries(t.vars)) el.style.setProperty(prop, val);
    // skeleton shimmer follows the active theme (never a hard-coded grey)
    el.style.setProperty("--sk1", t.vars["--primary-l"] || t.vars["--pimg-bg"]);
    el.style.setProperty("--sk2", t.dark ? t.vars["--card"] : "#FFFFFF");
    // pre-paint hints kept in sync so a later reload matches what the shopper sees
    if(el.classList && el.classList.toggle){
      el.classList.toggle("night", !!t.dark);
      el.classList.toggle("frost", !!winterMode);
    }
  }
  if(body && body.classList){
    if(t.dark) body.classList.add("dark"); else body.classList.remove("dark");
    if(winterMode) body.classList.add("winter"); else body.classList.remove("winter");
  }
  const meta = (typeof document!=="undefined"&&document.querySelector) ? document.querySelector('meta[name="theme-color"]') : null;
  if(meta) meta.setAttribute("content", t.dark ? "#242424" : "#DFFF00");
  buildSnow();
}
/* ---------- WINTER MODE (snow falling from the top of the page) ---------- */
const SNOW_GLYPHS = ["❄","❅","❆","•","∗"];
function snowCount(){
  const w = (typeof window!=="undefined" && window.innerWidth) ? window.innerWidth : 1200;
  return w < 640 ? 26 : (w < 1100 ? 40 : 56);
}
function buildSnow(){
  const layer = (typeof document!=="undefined"&&document.getElementById) ? document.getElementById("snowLayer") : null;
  if(!layer) return;
  const want = winterMode ? snowCount() : 0;
  if(layer.childElementCount === want) return;          // already correct — do no work
  layer.innerHTML = "";
  if(!want) return;
  if(typeof window!=="undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let html = "";
  for(let i=0;i<want;i++){
    const size = (8 + Math.random()*16).toFixed(1);
    const left = (Math.random()*100).toFixed(2);
    const dur  = (7 + Math.random()*11).toFixed(2);
    const delay= (-Math.random()*16).toFixed(2);
    const drift= ((Math.random()*160)-80).toFixed(0);
    const op   = (0.45 + Math.random()*0.5).toFixed(2);
    html += '<span class="snowflake" style="left:'+left+'%;font-size:'+size+'px;opacity:'+op+
            ';animation-duration:'+dur+'s;animation-delay:'+delay+'s;--dx:'+drift+'px">'+
            SNOW_GLYPHS[i % SNOW_GLYPHS.length]+'</span>';
  }
  layer.innerHTML = html;
}
function applyWinter(on){
  winterMode = !!on;
  store.set("nukto.winter", winterMode);
  applyTheme();
  try{ renderHeader(); }catch(e){}
  toast(winterMode ? "❄️ Winter Mode ON — barf gir rahi hai" : "☀️ Winter Mode OFF");
}
function toggleWinter(){ applyWinter(!winterMode); try{ render(); }catch(e){} }
/* Lemon ⇄ Charcoal Night: one tap in the header, remembered across reloads. */
function toggleNight(){
  chooseTheme(themeObj().dark ? "lemon" : "charcoal");
}
function openThemePanel(){ const p=$id("themePanel"); if(p) p.classList.toggle("open"); }
function chooseTheme(k){
  applyTheme(k); store.set("nukto.theme", themeKey);
  try{ renderHeader(); renderFooter(); render(); }catch(e){}
  toast("Theme: "+themeObj().name+" ✅");
}
function injectThemePanel(){
  if(typeof document==="undefined" || !document.createElement || !document.body || !document.body.appendChild) return;
  const div=document.createElement("div");
  div.id="themePanel"; div.className="theme-panel";
  div.innerHTML = `<div class="tp-head"><b>🎨 Look</b><button class="tp-x" onclick="openThemePanel()">✕</button></div>`+
    `<div class="tp-sub">Lemon Edition · saved on this device.</div>`+
    `<div class="tp-list">`+
      Object.keys(THEMES).map(k=>{
        const t=THEMES[k];
        return `<button class="tp-item ${k===themeKey?"on":""}" onclick="chooseTheme('${k}')">`+
          `<span class="tp-swatch" style="background:${t.vars["--bg"]};box-shadow:inset 0 0 0 2px ${t.vars["--primary"]}"></span>`+
          `<span>${t.name}</span>${k===themeKey?"<span class='tp-chk'>✓</span>":""}</button>`;
      }).join("")+
      `<button class="tp-item ${winterMode?"on":""}" onclick="toggleWinter();openThemePanel()">`+
      `<span class="tp-swatch" style="background:#E8F4FF">❄</span><span>Winter Mode (snow)</span>${winterMode?"<span class='tp-chk'>✓</span>":""}</button>`+
    `</div>`;
  document.body.appendChild(div);
  const fab=document.createElement("button");
  fab.id="themeFab"; fab.className="theme-fab"; fab.title="Change theme"; fab.innerHTML="🎨";
  fab.onclick=()=>openThemePanel();
  document.body.appendChild(fab);
}
let _tpApplied=false;
function applyThemeOnce(){
  if(_tpApplied) return; _tpApplied=true;
  let saved="";
  try{ saved = store.get("nukto.theme", "") || ""; }catch(e){}
  try{ winterMode = !!store.get("nukto.winter", false); }catch(e){}
  applyTheme(resolveThemeKey(saved));
}

/* ---------- In-memory product catalog ---------- */
// backward compat: purani catalog.js (cached copy) NUKTA_CATALOG set karti thi
if(typeof window.NUKTO_CATALOG==="undefined" && typeof window.NUKTA_CATALOG!=="undefined") window.NUKTO_CATALOG=window.NUKTA_CATALOG;
const RAW = (typeof window.NUKTO_CATALOG !== "undefined" && window.NUKTO_CATALOG.length)
  ? window.NUKTO_CATALOG : (typeof FALLBACK !== "undefined" ? FALLBACK : []);
// normalise into app products
function decodeHTML(x){ return String(x||"").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&#0*39;/g,"'").replace(/&#x27;/gi,"'").replace(/&quot;/gi,'"').replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&"); }
function cleanName(x){ return decodeHTML(x).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(); }
function cleanDesc(x){ return decodeHTML(x).replace(/\[video[\s\S]*?\[\/video\]/gi," ").replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/\r/g,"").replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim(); }
function norm(p, i){
  return {
    id: p.id || p.sku || ("p"+i),
    name: cleanName(p.name || p.n || "Untitled") || "Untitled",
    cat: p.cat || "other",
    catLabel: p.catLabel || p.cl || "Other",
    emoji: p.emoji || p.e || "📦",
    cost: Number(p.cost||0),
    price: Number(p.price||0),
    img: p.img||"",
    desc: cleanDesc(p.desc || p.d || ""),
    stock: Number(p.stock!==undefined?p.stock:p.s||0),
    store: p.store||"",
    gal: Array.isArray(p.gal)?p.gal:[],
    vars: Array.isArray(p.vars)?p.vars:[],
    tags: Array.isArray(p.tags)?p.tags:[],
    specs: Array.isArray(p.specs)?p.specs:[],
    g: Number(p.g||0), c: Number(p.c||0), t: Number(p.t||0), m: Number(p.m||0),
    new: Number(p.new||0), na: Number(p.na||0), short: p.short||"",
    hidden: !!p.hidden, mergedInto: p.mergedInto||"",
  };
}
let PRODUCTS = [];
let PRODUCT_ALIASES = {};
function allProducts(){ return PRODUCTS.filter(p=>!p.hidden); }
function groupKey(p){ return normText(p.name)+"|"+String(p.cat||""); }
// The feed contains the same listing repeatedly (sometimes at different prices). Keep
// one customer-facing card, retain every SKU as an alias for old links/orders, and turn
// distinct prices into selectable options instead of showing the product three times.
function consolidateCatalogProducts(){
  PRODUCT_ALIASES={};
  const groups=new Map();
  allProducts().forEach(p=>{ if(!p.hidden){ const k=groupKey(p); if(!groups.has(k)) groups.set(k,[]); groups.get(k).push(p); } });
  groups.forEach(group=>{
    if(group.length<2) return;
    const canonical=group.find(p=>p.vars&&p.vars.length) || group[0];
    const options=[]; const optionKeys=new Set();
    const addOption=(label,price)=>{
      const pr=Math.round(Number(price)||0); if(pr<=0) return;
      const key=String(label||"").trim().toLowerCase()+"|"+pr;
      if(optionKeys.has(key)) return; optionKeys.add(key); options.push({la:String(label||"Option "+(options.length+1)),pr});
    };
    (canonical.vars||[]).forEach(v=>addOption(v.la||v.label||"Option "+(options.length+1),v.pr||v.price||canonical.price));
    const simple=group.filter(p=>!(p.vars&&p.vars.length));
    const prices=[...new Set(simple.map(p=>Math.round(Number(p.price)||0)).filter(Boolean))];
    if(simple.length>1 && prices.length>1) prices.forEach((pr,i)=>addOption("Option "+(i+1),pr));
    group.forEach((p,idx)=>{
      if(p===canonical) return;
      PRODUCT_ALIASES[p.id]=canonical.id; p.hidden=true; p.mergedInto=canonical.id;
      canonical.stock=Math.max(Number(canonical.stock)||0,Number(p.stock)||0);
      if(Number(p.cost)>0) canonical.cost=canonical.cost>0?Math.min(canonical.cost,p.cost):p.cost;
      if(p.img && p.img!==canonical.img && !String(p.img).startsWith("data:") && !(canonical.gal||[]).includes(p.img)) canonical.gal=(canonical.gal||[]).concat(p.img);
      (p.gal||[]).forEach(g=>{if(g && !(canonical.gal||[]).includes(g)) canonical.gal=(canonical.gal||[]).concat(g);});
      (p.vars||[]).forEach(v=>addOption(v.la||v.label||"Option "+(options.length+1),v.pr||v.price||p.price));
      if(!(p.vars&&p.vars.length) && simple.length>1 && prices.length<=1) addOption("Option 1",p.price);
    });
    if(options.length>1){ options.sort((a,b)=>a.pr-b.pr || a.la.localeCompare(b.la)); if(options.every(o=>/^Option \d+$/i.test(o.la))) options.forEach((o,i)=>o.la="Option "+(i+1)); canonical.vars=options; canonical.price=options[0].pr; }
    canonical.gal=(canonical.gal||[]).slice(0,12);
    canonical.mergedIds=group.filter(p=>p!==canonical).map(p=>p.id);
  });
}
function shuffleProducts(){
  // Deliberately do not persist the seed: a fresh page load gets a fresh order.
  // Test-only escape hatch (headless harness sets NUKTO_NO_SHUFFLE=1 so every run
  // asserts the same order). Browsers have no process.env, so live shuffle is unchanged.
  try{ if(typeof process!=="undefined"&&process.env&&process.env.NUKTO_NO_SHUFFLE) return; }catch(e){}
  for(let i=PRODUCTS.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [PRODUCTS[i],PRODUCTS[j]]=[PRODUCTS[j],PRODUCTS[i]]; }
}

// apply persisted admin edits over base catalog
function applyOverrides(){
  const ov = store.get("nukto.prodEdit", {});
  PRODUCTS = PRODUCTS.map(p => {
    const e = ov[p.id];
    const out = Object.assign({}, p, e||{});
    // server par stock khatam (out of stock) — lekin admin ka explicit local stock edit jeetta hai
    if(cloudOOS.has(p.id) && !(e && e.stock !== undefined && e.stock !== null)) out.stock = 0;
    return out;
  });
}

// Load the catalog (full CSV export, or inline fallback when offline) + apply edits.
function initCatalog(){
  const src = (typeof window.NUKTO_CATALOG !== "undefined" && window.NUKTO_CATALOG.length)
    ? window.NUKTO_CATALOG : (typeof FALLBACK !== "undefined" ? FALLBACK : []);
  PRODUCTS = src.map(norm);
  // admin-added products (persist across reload)
  customProducts.forEach(cp=>{
    if(!PRODUCTS.some(p=>p.id===cp.id)) PRODUCTS.unshift(norm(cp));
  });
  // admin-deleted products (persist across reload) — drop them & their edits
  if(deletedIds.length){ const del=new Set(deletedIds); PRODUCTS=PRODUCTS.filter(p=>!del.has(p.id)); }
  consolidateCatalogProducts();
  // persisted admin edits go LAST so an explicit price/stock/name edit always wins
  // over merge-derived values (canonical.price would otherwise reset on every reload)
  applyOverrides();
  shuffleProducts();
  // apply category renames to every product's label so cards show the new name
  Object.entries(catOverrides).forEach(([slug,o])=>{ if(o&&o.name){ allProducts().forEach(p=>{ if(p.cat===slug) p.catLabel=o.name; }); } });
  CATEGORIES = buildCategories();
  buildPromoDiscounts();
  // Search index lazy banta hai pehli search par (_doc) — startup tez rehta hai.
  sanitizeCart();
}
// drop any cart/wishlist entries that reference products that no longer exist,
// and clamp quantities to available stock.
function sanitizeCart(){
  cart = cart.filter(i=>prod(i.id)).map(i=>({id:i.id, qty:Math.min(i.qty, prod(i.id).stock), v:i.v||"", price:i.price||0}));
  wishlist = wishlist.filter(id=>prod(id));
}


/* ---------- categories (derived from catalog) ---------- */
function buildCategories(){
  const m = {};
  allProducts().forEach(p=>{
    if(p.hidden) return;
    if(!m[p.cat]) m[p.cat] = { id:p.cat, slug:p.cat, name:p.catLabel, emoji:p.emoji, count:0 };
    m[p.cat].count++;
  });
  // admin-created categories (persist, even with 0 products)
  customCategories.forEach(c=>{
    if(!m[c.slug]) m[c.slug] = { id:c.slug, slug:c.slug, name:c.name, emoji:c.emoji||"📦", count:0, custom:true };
  });
  let list = Object.values(m);
  // rename via admin override (applies everywhere the category is listed)
  list.forEach(c=>{ const o=catOverrides[c.slug]; if(o){ if(o.name) c.name=o.name; if(o.emoji) c.emoji=o.emoji; } });
  // hide categories an admin deleted
  if(hiddenCategories.length){ const hid=new Set(hiddenCategories); list=list.filter(c=>!hid.has(c.slug)); }
  return list.sort((a,b)=>b.count-a.count);
}
function getCat(id){ return CATEGORIES.find(c=>c.id===id) || {id, slug:id, name:id, emoji:"📦"}; }

/* ---------- clean line-style category icons (replaces cartoon emoji) ---------- */
const CAT_ICONS = {
  home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"/><path d="M10 20v-5h4v5"/>',
  beauty:'<path d="M9 3h6l1 5H8z"/><path d="M8 8v10a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V8"/><path d="M12 12v4"/>',
  gadgets:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  fashion:'<path d="M8 3l-5 5 3 2v11h12V10l3-2-5-5"/><path d="M8 3l4 4 4-4"/>',
  automotive:'<path d="M5 12l1.5-4.5A2 2 0 0 1 8.4 6h7.2a2 2 0 0 1 1.9 1.5L19 12"/><rect x="4" y="12" width="16" height="6" rx="1.5"/><path d="M6.5 15h.01M17.5 15h.01"/>',
  books:'<path d="M12 5c-1.5-1.2-3.6-1.6-8-1.5V19c4.4-.1 6.5.3 8 1.5 1.5-1.2 3.6-1.6 8-1.5V3.5c-4.4-.1-6.5.3-8 1.5z"/><path d="M12 5v15.5"/>',
  gifts:'<rect x="4" y="9" width="16" height="12" rx="1.5"/><path d="M4 13h16M12 9v12"/><path d="M12 9c-3.5 0-5-1.5-5-3.5C7 4 8 3 9.5 3 12 3 12 9 12 9zm0 0c3.5 0 5-1.5 5-3.5C17 4 16 3 14.5 3 12 3 12 9 12 9z"/>',
  tools:'<path d="M14.5 6.5a4 4 0 0 1 5-3.9l-2.6 2.6 1.5 1.5L21 4.1a4 4 0 0 1-3.9 5L9 19a2 2 0 0 1-3 0 2 2 0 0 1 0-3z"/>',
  travel:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M4 13h16M12 8v12"/>',
  kids:'<rect x="4" y="8" width="7" height="12" rx="1"/><rect x="13" y="8" width="7" height="12" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/><circle cx="11" cy="7" r="1"/><circle cx="13" cy="7" r="1"/>',
  other:'<path d="M4 8l1-4h14l1 4"/><path d="M4 8v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M4 8h16"/>',
  pets:'<circle cx="9" cy="14" r="1.6"/><circle cx="15" cy="14" r="1.6"/><circle cx="6.8" cy="11" r="1.4"/><circle cx="17.2" cy="11" r="1.4"/><path d="M9 14s1 2 3 2 3-2 3-2"/><ellipse cx="12" cy="16" rx="1" ry="0.7"/>',
  islamic:'<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path d="M15.5 9a4 4 0 0 1 0 6 4 4 0 0 1 0-6z"/>',
  groceries:'<path d="M6 7h12l-1.3 12a2 2 0 0 1-2 1.8H9.3a2 2 0 0 1-2-1.8z"/><path d="M9 10a3 3 0 0 1 6 0"/><path d="M6 7L5 4h14l-1 3"/>',
};
function catIcon(slug, size){
  size = size||24;
  const inner = CAT_ICONS[slug] || CAT_ICONS.other;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

/* ---------- seeded pseudo-reviews (5–12 per product) ---------- */
// Real Pakistani customer-style names (2-word full names + a few titles/nicknames) — reads like genuine shoppers
const REVIEW_NAMES = [
  "Muhammad Ali","Ayesha Khan","Zainab Tariq","Usman Sheikh","Fatima Noor","Bilal Hussain",
  "Sana Javed","Hamza Farooq","Mahnoor Fatima","Areeba Siddiqui","Komal Raza","Noman Hassan",
  "Waqas Malik","Sadia Aslam","Emaan Qureshi","Hassan Raza","Ramsha Khan","Adeel Ahmed",
  "Zoya Sheikh","Haris Bhatti","Muhammad Bilal","Dua Zafar","Saad Khan","Hira Akhtar",
  "Talha Mirza","Iqra Saeed","Shayan Ali","Nida Yousaf","Umar Farooq","Tayyaba Aslam",
  "Rehan Iqbal","Fiza Naz","Kashif Raza","Rabia Aslam","Anam Shahid","Murtaza Ali",
  "Hafiz Imran","Dr. Sadaf","Mian Saif","Choudhary Rafiq","Rana Ashraf","Ali Raza",
  "Abu Bakar","Shoaib Ahmed","Bakhtawar Shah","Nimra Khalid","Sajid Mehmood","Maliha Kanwal",
  "Rukhsana Perveen","Muhammad Zubair","Aiman Baig","Shahzaib Khan","Erum Naz","Danish Ali",
  "Beenish Fatima","Owais Raza","Lubna Qureshi","Ghulam Abbas","Farah Noreen","Khalid Mahmood"
];
const REVIEW_TEXTS = [
  "Bilkul photos jaisa hi mila, quality best hai. Delivery bhi time par thi. Highly recommended!",
  "Same as picture, packing perfect. Delivery mein sirf 2 din lage. Bohat acha experience.",
  "Good quality for this price. Working perfectly since a week. Would definitely buy again.",
  "Maza aaya! Product genuine hai aur mera poora paisa wasool. Shukriya Manesh Kumar Commission Agent.",
  "Fast delivery, product exactly as described. Customer support replied within an hour.",
  "Quality theek hai, kaam bilkul as expected. Family ne bhi pasand kiya.",
  "Satisfied with the product and packaging. Delivery guy bhi polite tha. 5 stars!",
  "Better than I expected at this price. Looks premium and works great.",
  "Genuine product. Order se pehle WhatsApp par confirm kiya, bohat helpful team.",
  "Product acha hai. Packing aur delivery both good. Overall recommended.",
  "Very useful, good build quality. Delivery nationwide timely pahunch gayi.",
  "Exactly like description. Worth every rupee. I will order more from here.",
  "Received in 2 days, well packed. Quality is solid, no issues so far.",
  "Amazing value for money. Works exactly as shown. Thank you!",
  "Ek number item, quality aur price dono theek. Delivery fast thi.",
];
// Real-looking reviews per product (seeded deterministic) + real user-submitted (local + cloud).
function allReviewsFor(p){
  const ur = store.get("nukto.userReviews", {})[p.id] || [];
  const seeded = reviewsFor(p.id).map(r=>Object.assign({}, r, {verified:true, mine:false}));
  const cloud = cloudReviews.filter(x=>x.product_id===p.id).map(r=>({name:r.user_name, rating:r.rating, date:(r.created_at||"").slice(0,10), text:r.text}));
  const userR = ur.map(r=>({name:r.name, rating:r.rating, date:r.date, text:r.text, verified:true, mine:true}));
  return [...userR, ...cloud, ...seeded].filter(r=>reviewMod[p.id+"|"+r.name+"|"+(r.date||"")]!=="hidden");
}
const _revCache = {}, _rateCache = {};
function reviewsFor(id){
  if(_revCache[id]) return _revCache[id];
  let seed=0; for(let i=0;i<id.length;i++) seed=(seed*31 + id.charCodeAt(i))>>>0;
  const seededRand=()=>{ seed=(seed*1103515245+12345)>>>0; return seed/4294967296; };
  const n=5+Math.floor(seededRand()*8); // 5–12
  const out=[];
  for(let i=0;i<n;i++){
    // realistic spread: average ~3 (2–4 ke beech), kuch 1–2 star bhi — har product alag
    let base=2.0 + seededRand()*2.3;          // 2.0–4.3 → average ≈ 3.1
    let rating=Math.min(5,Math.round(base*2)/2);
    if(seededRand()<0.09) rating=1;           // occasional 1-star (real reviews mein hota hai)
    out.push({
      name: REVIEW_NAMES[Math.floor(seededRand()*REVIEW_NAMES.length)],
      rating,
      date: new Date(Date.now() - Math.floor(seededRand()*60)*864e5).toISOString().slice(0,10),
      text: REVIEW_TEXTS[Math.floor(seededRand()*REVIEW_TEXTS.length)],
    });
  }
  _revCache[id]=out;
  return out;
}
function avgRating(id){ if(_rateCache[id]!=null) return _rateCache[id]; const r=reviewsFor(id); const v=r.reduce((a,x)=>a+x.rating,0)/r.length; _rateCache[id]=v; return v; }
function stars(n){ let s=""; for(let i=1;i<=5;i++) s+= i<=Math.round(n)?"★":`<span class="sc">★</span>`; return s; }

/* ---------- recommendation / targeting engine ---------- */
// Hot sellers: quality + popularity + good price + trending (used for guests & feed start)
function hotScore(p){
  let s = avgRating(p.id)*3;
  s += Math.min(4, reviewsFor(p.id).length/8);       // popularity
  if(p.t) s+=3; if(p.g) s+=1.5; if(p.m) s+=1; if(p.c) s+=0.5;
  if(p.price>0 && p.price<2500) s+=1;                 // good price
  if(p.price>0 && p.price/p.cost>=2) s+=0.5;          // good margin/quality
  if(p.stock===0) s-=6;
  return s;
}
function hotSelling(n){ n=n||12; return [...allProducts()].filter(p=>p.stock>0).sort((a,b)=>hotScore(b)-hotScore(a)).slice(0,n); }
// social proof + stock-urgency labels
function socialProof(p){
  const bought = reviewsFor(p.id).length + (p.price>0? Math.min(120, Math.round((9804/(p.price||1)) + (p.m?12:0))) : 0);
  const inCart = (analytics.addToCart[p.id]||0) || Math.min(9, 1 + (p.t||0) + (p.c||0) + (p.m||0));
  return { bought, inCart };
}
// Only a real "Out of Stock" label is shown.
// The old "⚡ Only N left in stock" was printed for stock <= 3, and catalog stock is a
// synthesised 1–60, so ~19% of all 9,804 products permanently showed fake urgency
// (that is the "5 left on every product" report).
function stockLabel(p){
  if(p.stock===0) return "<b style='color:var(--err)'>Out of Stock</b>";
  return "";
}

/* ---------- TAGS (clickable category-style sections) ---------- */
// Har tag ka naam, icon, colour, aur test (kis product ko shift karta hai)
const WINTER_RE = /winter|wool|jacket|sweater|sweter|scarf|thermal|shawl|hoodie|cardigan|muffler|coat|hudi|jersey|parka/i;
const SPECIAL_RE = /gift\s*set|combo|special|limited|\bpack\s*of\b|\bbox\b|premium|exclusive|set\s*of/i;
const TAGS = [
  {id:"hosell",  label:"🏆 High Selling", cls:"hosell",  test:p=>hsScore(p)>=2},
  {id:"hot",     label:"🔥 Hot",          cls:"hot",     test:p=>p.t===1 && p.stock>0},
  {id:"trending",label:"✨ Trending",     cls:"trending",test:p=>p.t===1},
  {id:"crazy",   label:"✨ Viral",        cls:"crazy",   test:p=>p.c===1},
  {id:"gadget",  label:"⚡ Gadgets",      cls:"gadget",  test:p=>p.g===1},
  {id:"musttry", label:"⭐ Must Try",     cls:"musttry", test:p=>p.m===1},
  {id:"winter",  label:"❄️ Winter",       cls:"winter",  test:p=>WINTER_RE.test(p.name)},
  {id:"special", label:"🎁 Special",      cls:"special", test:p=>SPECIAL_RE.test(p.name)},
  {id:"new",     label:"🆕 New",          cls:"special", test:p=>p.new===1 && p.stock>0},
  {id:"na",      label:"🚫 Not Available", cls:"bad",     test:p=>p.na===1},
];
// High-selling threshold (top ~12% best sellers — deterministic, stable per session)
function hsScore(p){ return p.stock>0 ? hotScore(p) : -999; }
let _HS_SET=null;
function hsset(){ if(_HS_SET) return _HS_SET; _HS_SET=new Set([...allProducts()].sort((a,b)=>hotScore(b)-hotScore(a)).slice(0,Math.max(1,Math.floor(PRODUCTS.length*0.12))).map(p=>p.id)); return _HS_SET; }
function productTags(p){ const s=hsset(); return TAGS.filter(t=>{ if(t.id==="hosell") return s.has(p.id); return t.test(p); }).map(t=>t.id); }
function getTag(id){ return TAGS.find(t=>t.id===id)||null; }
// products belonging to a tag (dedup by id)
function productsForTag(id){
  if(id==="hosell"){ const s=hsset(); return [...allProducts()].filter(p=>s.has(p.id)); }
  const t=getTag(id); const re=id==="winter"?WINTER_RE:(id==="special"?SPECIAL_RE:null);
  if(!t) return [];
  return allProducts().filter(p=>re ? re.test(p.name) : t.test(p));
}
// Personalized for a signed-in user, based on gender + age group + quality
function recommendProducts(n){
  n=n||12;
  if(!user) return hotSelling(n);
  const G=(user.gender||"Other"), A=(user.ageGroup||"Adult");
  const map=new Map();
  allProducts().forEach(p=>{
    let s=0;
    if(G==="Female"){ if(["beauty","fashion","gifts","home","kids","pets"].includes(p.cat)) s+=3; if(p.m||p.t) s+=1; }
    else if(G==="Male"){ if(["gadgets","automotive","tools","other"].includes(p.cat)) s+=3; if(p.g||p.t) s+=1; }
    else { if(p.t) s+=1; }
    if(A==="Teenager"){ if(["gadgets","fashion","kids","books"].includes(p.cat)) s+=2; if(p.t||p.g) s+=1; }
    else if(A==="Kid"){ if(["kids","pets","books"].includes(p.cat)) s+=3; }
    else if(A==="Senior"){ if(["home","beauty","islamic","pets"].includes(p.cat)) s+=2; }
    else { if(["home","beauty","automotive","gadgets","fashion"].includes(p.cat)) s+=1; }
    s += avgRating(p.id);                        // quality
    s += Math.min(3, reviewsFor(p.id).length/10);// popularity
    if(p.price>0 && p.price<3000) s+=0.5;        // good price
    if(p.t) s+=2; if(p.g||p.m) s+=1;
    map.set(p.id, s + hotScore(p));              // blend with hot-selling signal
  });
  return [...allProducts()].filter(p=>p.stock>0).sort((a,b)=>map.get(b.id)-map.get(a.id)).slice(0,n);
}
// Products similar to a given one (same category + shared flags), best-rated first
function similarTo(id){
  const p=prod(id); if(!p) return [];
  const same=allProducts().filter(x=>x.id!==id && x.cat===p.cat && x.stock>0)
    .sort((a,b)=>avgRating(b.id)-avgRating(a.id));
  if(same.length>=12) return same.slice(0,12);
  const flags=allProducts().filter(x=>x.id!==id && x.cat!==p.cat && x.stock>0 &&
    ((p.g&&x.g)||(p.c&&x.c)||(p.t&&x.t)||(p.m&&x.m)))
    .sort((a,b)=>avgRating(b.id)-avgRating(a.id));
  return [...same, ...flags].slice(0,12);
}

/* ---------- utils ---------- */
const round2 = n => Math.round((Number(n)+Number.EPSILON)*100)/100;
const fmt2 = n => "Rs. " + round2(n).toLocaleString("en-PK",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtCharge = n => "Rs. " + round2(n).toFixed(2).padStart(5,"0");
const fmt = n => "Rs. " + Math.round(n).toLocaleString("en-PK");
function prod(id){
  const key=PRODUCT_ALIASES[String(id||"")]||String(id||"");
  return PRODUCTS.find(p=>p.id===key) || PRODUCTS.find(p=>p.id===id);
}

/* ---------- CLEAN PRODUCT URLs (slugs) ----------
   Pehle URL me supplier ki internal key nazar aati thi:
       #product:hhc-3764030
   Ab product ka naam slug ban kar aata hai, aur aakhir me ek chhota
   non-guessable code lagta hai taake do same-naam products alag rahein:
       #product:astronaut-galaxy-star-projector-lamp-p7k2m9
   AHEM: andar ka `p.id` bilkul nahi badla. Catalog, cart, orders,
   wishlist, analytics — sab wahi purani key use karte hain, is liye
   purana data safe hai aur purane links bhi chalte rehte hain. */
function slugify(str){
  return String(str||"").toLowerCase()
    .replace(/&[a-z]+;/g," ")          // HTML entities
    .replace(/[^a-z0-9]+/g,"-")        // non-alnum -> dash
    .replace(/^-+|-+$/g,"")
    .slice(0,60).replace(/-+$/,"");
}
// internal id -> chhota stable code (base36 hash). Supplier ka number
// isse wapas nikalna mumkin nahi, aur har product ke liye unique rehta hai.
function idCode(id){
  let h = 2166136261;
  const str = String(id);
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36).slice(0,6).padStart(6,"0");
}
let _slugMap = null;
function slugMap(){
  if(_slugMap) return _slugMap;
  _slugMap = Object.create(null);
  for(const p of PRODUCTS) _slugMap[productSlug(p)] = p.id;
  return _slugMap;
}
function invalidateSlugMap(){ _slugMap = null; }
function productSlug(p){
  if(!p) return "";
  const base = slugify(decodeHTML(p.name)) || "product";
  return base + "-" + idCode(p.id);
}
// slug YA purani raw id — dono se product mil jata hai (backward compatible)
function resolveProduct(arg){
  const a = String(arg||"");
  if(!a) return null;
  const direct = prod(a);            // purane links: #product:hhc-123
  if(direct) return direct;
  const id = slugMap()[a];
  if(id) return prod(id);
  const m = a.match(/-([a-z0-9]{6})$/);   // naam badal gaya ho to code se dhoondo
  if(m){ const hit = PRODUCTS.find(x=>idCode(x.id)===m[1]); if(hit) return hit; }
  return null;
}
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

/* ---------- state ---------- */
let CATEGORIES = [];
let cart = store.get("nukto.cart", []);
let user = store.get("nukto.user", null);
let wishlist = store.get("nukto.wish", []);
let admin = false; // SECURITY: session-scoped only — never persisted, so a stored "nukto.admin" flag can't bypass login.
/* ---- team members, roles & login session ---- */
const ROLES={
  owner:  {label:"Owner",        groups:["main","catalog","ops","finance","growth","config"], edit:true,  team:true},
  admin:  {label:"Admin",        groups:["main","catalog","ops","finance","growth","config"], edit:true,  team:true},
  editor: {label:"Editor",       groups:["main","catalog","ops","growth"],                    edit:true,  team:false},
  catalog:{label:"Catalog Manager",groups:["main","catalog"],                                 edit:true,  team:false},
  ops:    {label:"Ops Manager",  groups:["main","ops"],                                       edit:true,  team:false},
  finance:{label:"Finance Manager",groups:["main","finance"],                                 edit:true,  team:false},
  viewer: {label:"Viewer (read-only)",groups:["main","catalog","ops","finance","growth","config"],edit:false,team:false},
  visitor:{label:"Visitor",      groups:["main"],                                             edit:false, team:false},
};
let team = store.get("nukto.team", []);
let session = store.get("nukto.session", null);
if(session && ROLES[session.role]) admin = true;
function role(){ return session ? (ROLES[session.role]||ROLES.viewer) : null; }
function canGroup(g){ const r=role(); return !!r && r.groups.includes(g); }
function needEdit(){ if(session && role() && !role().edit){ toast("🔒 Aapka role '"+role().label+"' read-only hai"); return false; } return true; }
function needTeam(){ if(!session || !role() || !role().team){ toast("🔒 Sirf Owner/Admin team manage kar sakte hain"); return false; } return true; }
let reviewMod = store.get("nukto.reviewMod", {});
function toggleReviewHide(key){ if(!needEdit())return; reviewMod[key]=reviewMod[key]==="hidden"?"":"hidden"; store.set("nukto.reviewMod",reviewMod); logAct((reviewMod[key]==="hidden"?"hid review ":"unhid review ")+key); render(); }
/* ---- customer notifications (order status: in-app + Brevo email + WhatsApp) ---- */
let notifs = store.get("nukto.notifs", []);
/* WhatsApp numbers must reach wa.me as a bare international number: 92 + 10 digits,
   no plus, no leading zero. Owners type the local form ("03420286170") and older
   builds stored "9203420286170" (92 glued onto the leading 0) — both are repaired
   here so every WhatsApp link on the site resolves. */
function waNumber(raw){
  let d = String(raw==null?"":raw).replace(/\D/g,"");
  if(!d) return "";
  if(d.indexOf("0092")===0) d = d.slice(2);            // 0092... -> 92...
  if(d.indexOf("920")===0 && d.length===13) d = "92"+d.slice(3); // 920342... -> 92342...
  if(d.charAt(0)==="0") d = "92"+d.slice(1);           // 0342...  -> 92342...
  else if(d.length===10 && d.charAt(0)==="3") d = "92"+d;        // 342...   -> 92342...
  return d;
}
function waLink(o,msg){ const full=waNumber(o.deliveryPhone||o.phone||""); return "https://wa.me/"+full+"?text="+encodeURIComponent(msg); }
function notifyCustomer(o,msg){
  notifs.unshift({phone:String(o.deliveryPhone||o.phone||""), msg:msg, orderId:o.id, date:new Date().toISOString()});
  notifs=notifs.slice(0,300); store.set("nukto.notifs",notifs);
  const u=users.find(x=>x.phone&&String(o.phone||"").endsWith(String(x.phone).slice(-9)))||users.find(x=>x.id===o.userId);
  if(u&&u.email) sendBrevo(settings.storeName+" — Order "+o.id, "<p>"+esc(msg)+"</p>", u.email);
}
function myNotifs(){ if(!user) return []; const ph=String(user.phone||""); return notifs.filter(n=>n.phone&&ph&&String(n.phone).endsWith(ph.slice(-9))); }
/* ---- activity log (who did what, when) ---- */
let activity = store.get("nukto.activity", []);
function logAct(msg){ activity.unshift({t:new Date().toISOString(), who:(session?session.name:"system"), msg:msg}); activity=activity.slice(0,200); store.set("nukto.activity",activity); }
/* ---- market-ratio pricing engine (live-editable from Admin → Pricing) ---- */
const CAT_DEF={"Home & Living": 1.85, "Kitchen & Dining": 1.0, "Fashion & Apparel": 1.57, "Health & Beauty": 1.1, "Electronics & Appliances": 1.57, "Automotive": 0.76, "Tools & DIY": 1.72, "Events & Gifting": 1.43, "Travel & Outdoor": 1.89, "Books & Stationery": 1.46, "Toys & Games": 1.0, "Islamic & Cultural": 1.47, "Groceries": 1.37, "Pets & Animals": 1.0, "_overall": 1.44};
const CAT_ALIAS={"Women's Fashion": "Fashion & Apparel", "Men's Fashion": "Fashion & Apparel", "Kids Accessories": "Fashion & Apparel", "Kids & Baby Wear": "Fashion & Apparel", "Baby & Kids Accessories": "Fashion & Apparel", "Personal Care": "Health & Beauty", "Beauty & Cosmetics": "Health & Beauty", "Skincare": "Health & Beauty", "Health & Wellness": "Health & Beauty", "Haircare": "Health & Beauty", "Gadgets": "Electronics & Appliances", "Mobile & Accessories": "Electronics & Appliances", "Cameras & Photography": "Electronics & Appliances", "Home Appliances": "Electronics & Appliances", "Electrical Supplies": "Electronics & Appliances", "Computers & Laptops": "Electronics & Appliances", "Audio & Entertainment": "Electronics & Appliances", "Oils & Lubricants": "Automotive", "Islamic Essentials": "Islamic & Cultural", "Baking and Cooking": "Groceries", "Pet Toys & Beds": "Pets & Animals", "Educational & Creative": "Books & Stationery", "Office Supplies": "Books & Stationery", "Chemicals & Raw Materials": "Tools & DIY", "Paint & Renovation": "Tools & DIY", "Fitness Gear": "Travel & Outdoor", "Backpacks & Duffel Bags": "Travel & Outdoor", "Travel Accessories": "Travel & Outdoor", "Dolls & Action Figures": "Toys & Games", "Furniture": "Home & Living", "Bedding & Linen": "Home & Living", "Cleaning & Organization": "Home & Living", "Grooming Products": "Pets & Animals", "Other": "_overall"};
let catRatios = store.get("nukto.catRatios", {});
let prodRatios = store.get("nukto.prodRatios", {});
let priceGuard = store.get("nukto.priceGuard", true);
function catDefRatio(label){ const k=CAT_ALIAS[label]||label; return (k in CAT_DEF)?CAT_DEF[k]:CAT_DEF["_overall"]; }
function curCatRatio(label){ return (label in catRatios)?catRatios[label]:catDefRatio(label); }
function curProdRatio(p){ return (p.id in prodRatios)?prodRatios[p.id]:curCatRatio(p.catLabel); }
function priceFromRatio(cost,r){ const t=Math.round(cost*r*0.94); return priceGuard?Math.max(t,Math.round(cost*1.25)):t; }
function persistRatios(){ store.set("nukto.catRatios",catRatios); store.set("nukto.prodRatios",prodRatios); store.set("nukto.priceGuard",priceGuard); }
let recently = store.get("nukto.recent", []);
let promo = store.get("nukto.promo", null);
let coupons = store.get("nukto.coupons", DEFAULT_COUPONS);
let analytics = store.get("nukto.analytics", {views:0, addCarts:0, productViews:{}, addToCart:{}});
let returns = store.get("nukto.returns", []);
let complaints = store.get("nukto.complaints", []);
let txns = store.get("nukto.txns", []);
let orders = store.get("nukto.orders", []);
let users = store.get("nukto.users", []);
let settings = Object.assign({}, DEFAULT_SETTINGS, store.get("nukto.settings", {}));
// Rebrand self-heal: jin devices par purana brand (Nukta/Nukto.Shop) settings me
// cache hua tha, unhe boot par naye brand par la do — warna Help & Support aur
// Contact page par purana naam/email dikhta rehta hai.
/* Brand lock: name/e-mail/domain are per-brand constants, never shared DB
   values — otherwise one brand's admin could rename the other storefront. */
function brandLockSettings(){
  settings.storeName = STORE_NAME;
  settings.storeShort = STORE_SHORT;
  settings.supportEmail = SUPPORT_EMAIL;
  settings.storeUrl = SITE_URL;
  settings.tagline = BRAND.tagline;
}
brandLockSettings();
if(String(settings.whatsapp||"").replace(/\D/g,"")==="9203420286170") settings.whatsapp=DEFAULT_SETTINGS.whatsapp;
let prodEdit = store.get("nukto.prodEdit", {});
// Per-product promotions are separate from the selling price, so the admin can
// change or remove a discount without losing the original price.
let productDiscounts = store.get("nukto.productDiscounts", {});
/* ---------- PROMO SALE DISCOUNTS (owner 2026-12-22: apne hisaab se ache
   discounts dein — 40/50/25/45/20/30, kuch par 10, kuch par 15; sab ek jaisi
   percentages NAHI). Base catalog price (CSV Variant Price) kabhi change nahi
   hota — ye sirf sale overlay hai, salePrice() is se discounted price banata
   hai. Admin panel ka per-product discount is par hamesha jeet-ta hai, aur
   PROMO_DISCOUNTS ko khaali karne se promo band ho jata hai. */
const PROMO_ENABLED = true;
let PROMO_DISCOUNTS = {};
const PROMO_RULES = [
  { re:/\b(bag|handbag|backpack|purse|clutch|wallet|tote)\b/i, pcts:[45,30,20,15,40,25] },
  { re:/\b(shoe|shoes|sneaker|sneakers|sandal|sandals|heel|heels|khussa|chappal|slipper|slippers|loafer|loafers)\b/i, pcts:[40,25,30,10,20,15] },
  { cat:"electronics-appliances", pcts:[50,30,25,15,40,20] },
  { cat:"health-beauty", pcts:[30,20,15,10,25,40] },
  { cat:"fashion-apparel", pcts:[45,30,20,15,25,50] },
  { cat:"home-living", pcts:[25,45,20,10,30,15] },
];
function buildPromoDiscounts(){
  PROMO_DISCOUNTS = {};
  if(!PROMO_ENABLED) return;
  const pool = allProducts().filter(p=>p.stock>0 && p.img && !isVideoUrl(p.img));
  PROMO_RULES.forEach(rule=>{
    const hits = pool.filter(p=> rule.cat ? p.cat===rule.cat : rule.re.test(p.name));
    if(!hits.length) return;
    const want = Math.min(8, hits.length);
    const step = Math.max(1, Math.floor(hits.length/want));
    for(let i=0, k=0; i<hits.length && k<want; i+=step, k++){
      const id = hits[i].id;
      if(!(id in PROMO_DISCOUNTS)) PROMO_DISCOUNTS[id] = rule.pcts[k % rule.pcts.length];
    }
  });
}
function discountPct(p){ return Math.max(0,Math.min(90,Number(productDiscounts[p&&p.id]||0) || Number(PROMO_DISCOUNTS[p&&p.id]||0))); }
function salePrice(p,base){ const n=Number(base==null?(p?p.price:0):base)||0; const d=discountPct(p); return d?Math.max(1,Math.round(n*(1-d/100))):n; }
function setProductDiscount(id,val){
  if(!needEdit()) return;
  const n=Math.max(0,Math.min(90,Number(val)||0));
  if(n) productDiscounts[id]=n; else delete productDiscounts[id];
  markStorefrontDirty(); saveAll(); render(); toast(n? (n+"% discount saved ✅") : "Product discount removed");
}
let deletedIds = store.get("nukto.deletedIds", []);   // products removed via admin (persist across reload)
let customProducts = store.get("nukto.customProducts", []); // manually added products (persist across reload)
let customCategories = store.get("nukto.customCategories", []); // manually added categories (persist across reload)
let hiddenCategories = store.get("nukto.hiddenCategories", []); // categories the admin chose to hide
let catOverrides = store.get("nukto.catOverrides", {});        // slug -> {name, emoji} (rename a category everywhere)
/* ---- global storefront sync state (admin publish -> all devices pull) ---- */
let stockDirty = new Set(store.get("nukto.stockDirty", [])); // ids jinka stock admin ne EXPLICITLY badla (sirf ye publish par jata hai, taake server ka real inventory stale value se overwrite na ho)
let couponGraves = store.get("nukto.couponGraves", []);      // retired coupon codes (tombstones, upper-case)
let cloudOOS = new Set(store.get("nukto.cloudOOS", []));     // server par stock<=0 (ephemeral display override — prodEdit/publish ka hissa NAHI)
function markStorefrontDirty(stockId){
  store.set("nukto.storefrontDirty", true);
  if(stockId){ stockDirty.add(String(stockId)); store.set("nukto.stockDirty", [...stockDirty].slice(-5000)); }
}
function isStorefrontDirty(){ return !!store.get("nukto.storefrontDirty", false); }
function adminSyncToken(){ return store.get("nukto.adminSyncToken", "") || ""; } // sirf is browser me — backup/sync me KABHI NAHI jata
// cloud integrations (Supabase + Brevo) — connected, best-effort & offline-safe
const SUPABASE_DEFAULT = {url:"https://vneknnmhnbkltkhihbok.supabase.co", key:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZuZWtubm1obmJrbHRraGloYm9rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgyNjcxMzQsImV4cCI6MjEwMzg0MzEzNH0.1l4Xa-TeUq8dn9TF3ZEKU_Nm37T1dyErH15oFzznF5o"};
let supabase = store.get("nukto.supabase", SUPABASE_DEFAULT);
// SECURITY: the Brevo API key (which can send mail) is NOT shipped in source and NOT
// written to localStorage/Supabase snapshots. Admin pastes it at runtime (Integrations →
// Brevo) to enable email for the current session only; it is kept in memory, never stored.
let brevo = Object.assign({apiKey:"",senderName:STORE_NAME,senderEmail:SUPPORT_EMAIL}, store.get("nukto.brevo",{}));
brevo.apiKey=""; // never let a persisted/stale key load into memory
let cloudReviews = store.get("nukto.cloudReviews", []);
let cloudReady = false;

// --- low-level Supabase REST helpers ---
const sbHeaders = (extra) => Object.assign({"apikey":supabase.key,"Authorization":"Bearer "+supabase.key}, extra||{});
function sbTable(t){ return (supabase.url||"").replace(/\/$/,"") + "/rest/v1/" + t; }
async function sbRpc(fn,args){ const r=await fetch((supabase.url||"").replace(/\/$/,"")+"/rest/v1/rpc/"+fn,{method:"POST",headers:sbHeaders({"Content-Type":"application/json"}),body:JSON.stringify(args)}); let d=null; try{ d=await r.json(); }catch(e){} return {ok:r.ok,status:r.status,data:d}; }
function supaFn(n){ return (supabase.url||"").replace(/\/$/,"")+"/functions/v1/"+n; }
// ---- SECURE SERVER-SIDE ORDER (via /functions/v1/checkout) ----
// SECURITY: browser ab DB RPC call NAHI karta. Saara order Edge Function
// (service_role) ke through jata hai. Client sirf {id,qty} + delivery
// details bhejta hai — price, delivery fee, coupon discount, wallet aur
// identity sab server derive karta hai. Purana flow user_id/user_key/
// delivery_fee/items_snapshot bhejta tha, jo tamper-able tha.
// Returns: object = server accepted (authoritative id/total);
//          false  = server REJECTED (block order);
//          null   = backend off/network down → local fallback.
let pendingSecure=null;
function sessionToken(){ return store.get("nukto.sessionToken","")||""; }
async function secureOrder(pm){
  if(!supabase.url) return null;
  try{
    const hdr={"Content-Type":"application/json"};
    const tk=sessionToken(); if(tk) hdr["x-session"]=tk;
    if(supabase.key) hdr["Authorization"]="Bearer "+supabase.key;
    const r=await fetch(supaFn("checkout"),{method:"POST",headers:hdr,body:JSON.stringify({
      items: cartLines().map(i=>({id:i.id, qty:i.qty, v:i.v||""})),
      tax_total: checkoutTaxTotal(), taxes: checkoutTaxLines(),
      coupon: promo?promo.code:"", pm: pm,
      name:$id("dname")?$id("dname").value.trim():"", phone:$id("dphone")?$id("dphone").value.trim():"",
      email:$id("demail")?$id("demail").value.trim():"", postal:$id("dpost")?$id("dpost").value.trim():"",
      city:$id("dcity")?$id("dcity").value.trim():"", address:$id("daddr")?$id("daddr").value.trim():"",
      province:$id("dprov")?$id("dprov").value.trim():"", note:$id("dnote")?$id("dnote").value.trim():"",
      pay_mode:(pm==="cod"?"cod":pm), advance_percent:(pm==="cod"?codAdvancePct():0)
    })});
    let d=null; try{ d=await r.json(); }catch(e){}
    if(r.ok && d && d.id) return d;
    /* 404 / 405 / 501 / 502 / 503 = the `checkout` Edge Function is not deployed, or the
       platform is hiccuping. That must NOT stop a customer from ordering: return null so the
       caller keeps the order locally and pushCloudOrder() syncs it once Supabase is reachable. */
    if(!r.status || r.status===403 || r.status===404 || r.status===405 || r.status===429 ||
       r.status===501 || r.status===502 || r.status===503){
      console.warn("[secure] checkout function unavailable ("+(r.status||"net")+") \u2014 order kept locally");
      return null;
    }
    if(r.status<500){ toast((d&&d.error)||"Order server-side reject \u2014 stock/coupon/wallet check fail \u274c"); return false; }
    return null;
  }catch(e){ return null; }
}
// ---- PASSWORD RESET (Edge Function only; koi public RPC nahi) ----
async function forgotPass(){
  const em=prompt("Apna account email likhein:"); if(!em) return;
  if(!supabase.url){ toast("Password reset ke liye cloud config chahiye"); return; }
  toast("Bheja ja raha hai...");
  try{ const r=await fetch(supaFn("password-reset"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"request",email:em})});
    toast(r.ok?"Agar account hai to reset link email par bheja gaya \u2705":"Reset email nahi bhej sake \u2014 baad mein try karein"); }
  catch(e){ toast("Network issue \u2014 baad mein try karein"); }
}
function resetView(arg){ const parts=String(arg||"").split("~"); const tok=parts[0]||"", em=decodeURIComponent(parts[1]||"");
  if(!tok||!em) return '<div class="wrap"><div class="empty">Reset link ghalat hai.</div></div>';
  return `<div class="wrap"><div class="auth-card"><h2>Reset Password</h2><p class="sub">${esc(em)} ke liye naya password set karein</p>
    <div class="field"><label class="label">New Password (min 8)</label><input class="input" type="password" id="r_pass"></div>
    <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="doResetPass('${esc(tok)}','${esc(em)}')">Save New Password</button>
  </div></div>`; }
async function doResetPass(tok,em){ const np=$id("r_pass").value; if(!np||np.length<8){ toast("Kam az kam 8 characters"); return; }
  try{
    const r=await fetch(supaFn("password-reset"),{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({action:"confirm",email:em,token:tok,password:np})});
    let d=null; try{ d=await r.json(); }catch(e){}
    if(r.ok&&d&&d.ok){ toast("Password update ho gaya \u2014 login karein \u2705"); location.hash="login"; }
    else toast((d&&d.error)||"Link expire ya ghalat hai \u274c \u2014 nayi reset request karein");
  }catch(e){ toast("Network issue \u2014 baad mein try karein"); }
}
async function sbSelect(t, q){
  if(!supabase.url||!supabase.key) return {ok:false, data:[]};
  try{ const r=await fetch(sbTable(t)+(q?("?"+q):""),{headers:sbHeaders()}); return {ok:r.ok, status:r.status, data:r.ok?await r.json():[]}; }
  catch(e){ return {ok:false, data:[]}; }
}
async function sbInsert(t, rows){
  if(!supabase.url||!supabase.key) return {ok:false};
  try{ const r=await fetch(sbTable(t),{method:"POST",headers:sbHeaders({"Content-Type":"application/json"}),body:JSON.stringify(Array.isArray(rows)?rows:[rows])}); return {ok:r.ok, status:r.status}; }
  catch(e){ return {ok:false}; }
}
async function sbUpsert(t, rows){
  if(!supabase.url||!supabase.key) return {ok:false};
  try{ const r=await fetch(sbTable(t),{method:"POST",headers:sbHeaders({"Content-Type":"application/json","Prefer":"resolution=merge-duplicates"}),body:JSON.stringify(Array.isArray(rows)?rows:[rows])}); return {ok:r.ok, status:r.status}; }
  catch(e){ return {ok:false}; }
}
async function sbDelete(t, q){
  if(!supabase.url||!supabase.key) return {ok:false};
  try{ const r=await fetch(sbTable(t)+(q?("?"+q):""),{method:"DELETE",headers:sbHeaders()}); return {ok:r.ok, status:r.status}; }
  catch(e){ return {ok:false}; }
}

// push the current store state into Supabase tables (best-effort, debounced).
// withSnapshot=false (the default) skips the big nukto_snapshot row — that row used to be
// written on every single save, which made routine edits slow and could stall the UI.
let _sbT=null;
async function syncCloud(withSnapshot){
  if(!supabase.url||!supabase.key) return {ok:false, reason:"no-config"};
  const rows=[]; // batch upserts
  // analytics (single row, id="main")
  rows.push({table:"nukto_analytics", rows:[{id:"main", views:analytics.views||0, add_carts:analytics.addCarts||0, orders_count:analytics.orders||0, product_views:analytics.productViews||{}, add_to_cart:analytics.addToCart||{}, date:new Date().toISOString().slice(0,10)}]});
  // coupons
  rows.push({table:"nukto_coupons", rows:coupons.map(c=>({id:c.code, code:c.code, type:c.type, value:c.value, min_order:c.minOrder, active:c.active, uses:c.uses||0, max_uses:c.maxUses||0, expiry:c.expiry||null, note:c.note||""}))});
  // settings (each key)
  rows.push({table:"nukto_settings", rows:[ {id:"store", setting_key:"storeName", value:settings.storeName}, {id:"store", setting_key:"deliveryFee", value:String(settings.deliveryFee)}, {id:"store", setting_key:"phone", value:settings.phone}, {id:"store", setting_key:"easypaisa", value:settings.easypaisa}, {id:"store", setting_key:"jazzcash", value:settings.jazzcash}, {id:"store", setting_key:"tagline", value:settings.tagline} ]});
  // recent orders (last 5) + users (last 20) + returns (last 5)
  const r=orders.slice(0,5).map(o=>({id:o.id, user_id:o.userId, items:o.items, total:o.total, subtotal:o.subtotal, discount:o.discount, tax_fee:o.taxTotal||0, pm:o.pm, payment_status:o.paymentStatus, order_status:o.orderStatus, delivery_status:o.deliveryStatus, delivery_name:o.deliveryName||"", delivery_phone:o.deliveryPhone||"", delivery_city:o.deliveryCity||"", delivery_address:o.deliveryAddress||"", delivery_province:o.deliveryProvince||"", delivery_postal:o.deliveryPostal||"", delivery_note:o.deliveryNote||"", created_at:o.date}));
  rows.push({table:"nukto_orders", rows:r});
  rows.push({table:"nukto_users", rows:users.slice(0,20).map(u=>({id:u.id, full_name:u.fullName, username:u.username, email:u.email||null, phone:u.phone, city:u.city, gender:u.gender, age_group:u.ageGroup, wallet_balance:u.walletBalance||0, status:u.status||"active"}))});
  rows.push({table:"nukto_returns", rows:returns.slice(0,5).map(x=>({id:x.id, order_id:x.orderId, user_id:x.userId, amount:x.amount, reason:x.reason, status:x.status}))});
  rows.push({table:"nukto_transactions", rows:txns.slice(0,40).map(t=>({id:t.id, type:t.type, amount:t.amount, method:t.method, status:t.status, ref:t.ref||null, user_id:t.userId||null, user_name:t.userName||null, user_email:t.userEmail||null, has_proof:!!t.proof, date:t.date||null}))});
  // full snapshot backup (only on explicit request — it is the biggest payload)
  if(withSnapshot) rows.push({table:"nukto_snapshot", rows:[{id:"snap-"+Date.now(), data:{settings, supabase, coupons, analytics, prodEdit, productDiscounts, users, orders, txns, returns}, created_at:new Date().toISOString()}]});
  clearTimeout(_sbT);
  _sbT=setTimeout(async()=>{ for(const b of rows){ await sbUpsert(b.table, b.rows); } }, 800);
  return {ok:true};
}

// load cloud data into the app (called once on boot); merges quietly, never overwrites local edits carelessly
async function loadCloud(){
  if(!supabase.url||!supabase.key) return;
  try{
    // reviews
    const rev = await sbSelect("nukto_reviews","select=*&order=created_at.desc&limit=200");
    if(rev.ok && rev.data && rev.data.length){ cloudReviews = rev.data; store.set("nukto.cloudReviews", cloudReviews); }
    cloudReady = true;
    // if local store is empty, hydrate analytics/coupons/settings so other device's data shows
    const an = await sbSelect("nukto_analytics","id=eq.main&select=*");
    if(an.ok && an.data && an.data.length){ const a=an.data[0]; if((analytics.views||0)<(a.views||0)){ analytics.views=a.views||0; analytics.addCarts=a.add_carts||0; analytics.orders=a.orders_count||0; analytics.productViews=a.product_views||{}; analytics.addToCart=a.add_to_cart||{}; } }
    // coupons + settings + products: pullStorefront() owns them now (global sync with tombstones + dirty-guard).
    if(render && typeof render==="function") render();
  }catch(e){ cloudReady=true; }
}

/* ============================================================
   GLOBAL STOREFRONT SYNC — admin publish → Supabase → all devices pull
   MASLA THA: admin edits (price/stock/name/discount/variants, deletes,
   custom products/categories, coupons, banner/settings) sirf admin ke
   browser (localStorage) me rehte thay — customers ko nazar nahi aate thay.
   AB: Publish → storefront-sync Edge Function (service_role) sanitized
   snapshot ko public tables me likhti hai → har device boot par pull karta hai.
   Kya sync hota hai: names/prices/stock/images/descriptions/gallery/
   variants/discounts, deletes (tombstones), custom products + categories,
   coupons (uses server-owned), banner + storefront settings.
   Kya KABHI sync nahi hota: cost/store (supplier info — yahan strip hoti
   hai + server par whitelist hai), users/orders/carts/wallets/passwords,
   team/sessions, aur koi bhi API key ya secret.
   ============================================================ */
const SETTING_SYNC_KEYS = ["storeName","tagline","banner","deliveryFee","deliveryFreeAbove","deliveryNote","supportEmail","phone","whatsapp","easypaisa","jazzcash","codAdvancePct","codEnabled","codNote"];
const SYNC_PROD_COLS = "id,name,cat,cat_label,emoji,price,img,description,stock,data,edited,updated_at";
// prodEdit key → canonical id (hidden merge-alias rows canonical par fold hote hain,
// taake cloud me dangling alias rows na banein jo pull par "custom" ban kar zinda hon)
function canonSyncId(id){ return PRODUCT_ALIASES[String(id||"")] || String(id||""); }
// Single product → publish-safe patch. cost/store/supplier fields yahan
// jaan-boojh kar NAHI liye — Edge Function bhi unhe whitelist se drop karti hai.
function cleanSyncProduct(id, src, withStock){
  const o = { id: String(id) };
  if(src.name != null) o.name = String(src.name).slice(0,200);
  if(src.price != null && isFinite(Number(src.price))) o.price = Math.round(Number(src.price));
  if(withStock && src.stock != null && isFinite(Number(src.stock))) o.stock = Math.max(0, Math.round(Number(src.stock)));
  if(src.img != null) o.img = String(src.img).slice(0,2000);
  if(src.desc != null) o.description = String(src.desc).slice(0,5000);
  else if(src.description != null) o.description = String(src.description).slice(0,5000);
  if(src.cat != null) o.cat = String(src.cat).slice(0,80);
  if(src.catLabel != null) o.cat_label = String(src.catLabel).slice(0,120);
  else if(src.cat_label != null) o.cat_label = String(src.cat_label).slice(0,120);
  if(src.emoji != null) o.emoji = String(src.emoji).slice(0,16);
  if(Array.isArray(src.gal)) o.gal = src.gal.filter(u=>u).slice(0,12).map(u=>String(u).slice(0,2000)); // [] = explicit clear
  if(Array.isArray(src.vars)) o.vars = src.vars.slice(0,50).map(v=>({la:String(v.la||v.label||"").slice(0,160), pr:Math.round(Number(v.pr!=null?v.pr:v.price)||0)})).filter(v=>v.la); // [] = explicit clear
  return o;
}
function buildStorefrontPayload(){
  const byId = {};
  // custom base FIRST, explicit prodEdit patches SECOND (fresh edits win over
  // the possibly-stale custom snapshot; stock survives only when stock-dirty)
  customProducts.forEach(cp => {
    if(!cp || !cp.id) return;
    const c = canonSyncId(cp.id);
    byId[c] = Object.assign(byId[c]||{id:c}, cleanSyncProduct(c, cp, true), {id:c});
  });
  Object.entries(prodEdit).forEach(([id, e]) => {
    if(!e || typeof e !== "object") return;
    const c = canonSyncId(id);
    const keepStock = stockDirty.has(String(id))||stockDirty.has(c);
    const merged = Object.assign(byId[c]||{id:c}, cleanSyncProduct(c, e, keepStock), {id:c});
    if(!keepStock) delete merged.stock; // stale base stock must never ride along
    byId[c] = merged;
  });
  const products = Object.values(byId).map(e => {
    // discount hamesha explicit (0 = server par purani discount clear). uses/ratios kabhi nahi.
    e.discount = Math.max(0, Math.min(90, Number(productDiscounts[e.id])||0));
    return e;
  });
  const tombstones = [...new Set(deletedIds.map(canonSyncId))];
  const couponsOut = coupons.filter(c=>c&&c.code).slice(0,500).map(c=>({
    code: String(c.code).trim().toUpperCase(),
    type: (c.type==="flat"||c.type==="ship")?c.type:"pct",
    value: Number(c.value)||0, min_order: Number(c.minOrder)||0,
    active: c.active!==false, max_uses: Number(c.maxUses)||0,
    expiry: c.expiry||"", start: c.start||"", note: String(c.note||"").slice(0,500)
    // NOTE: `uses` count server-owned hai (orders par +1) — bhejte hi nahi.
  }));
  const settingsOut = {};
  SETTING_SYNC_KEYS.forEach(k => { settingsOut[k] = settings[k]; });
  return {
    products, tombstones,
    stockIds: [...new Set([...stockDirty].map(canonSyncId))],
    coupons: couponsOut,
    couponGraves: [...new Set((couponGraves||[]).map(c=>String(c).trim().toUpperCase()))].slice(0,500),
    settings: settingsOut,
    categories: { custom: customCategories||[], hidden: hiddenCategories||[], overrides: catOverrides||{} }
  };
}
// Admin → sab devices. Sirf token wala publish kar sakta hai (server verify karta hai).
async function publishStorefront(){
  const tok = adminSyncToken();
  if(!tok){ toast("Pehle sync token save karein (neeche) 🔑"); return {ok:false, why:"no-token"}; }
  if(!supabase.url){ toast("Supabase connect nahi ❌"); return {ok:false, why:"no-cloud"}; }
  toast("Publishing to all devices... 🌍");
  try{
    const r = await fetch(supaFn("storefront-sync"), {
      method: "POST",
      headers: {"Content-Type":"application/json","x-admin-token":tok},
      body: JSON.stringify(Object.assign({action:"publish", v:1}, buildStorefrontPayload()))
    });
    let d = null; try{ d = await r.json(); }catch(e){}
    if(r.ok && d && d.ok){
      store.del("nukto.storefrontDirty"); stockDirty = new Set(); store.del("nukto.stockDirty");
      store.set("nukto.storefrontPublishedAt", new Date().toISOString());
      logAct("published storefront to all devices 🌍 ("+((d.counts&&d.counts.products)||0)+" products)");
      saveAll(); render(); toast("Published! Sab devices par live ✅");
      return {ok:true, counts:d.counts};
    }
    toast("Publish failed: "+((d&&d.error)||("HTTP "+r.status))+" ❌");
    return {ok:false, why:((d&&d.error)||("HTTP "+r.status))};
  }catch(e){ toast("Network issue — publish nahi hua ❌"); return {ok:false, why:"network"}; }
}
// Har device boot par (best-effort). Admin ke unpublished edits mehfooz: dirty ho to skip.
async function pullStorefront(manual){
  if(!supabase.url || !supabase.key) return {ok:false, why:"no-cloud"};
  if(isStorefrontDirty()){
    if(manual) toast("Pehle Publish karein — unpublished changes pull se mehfooz hain ⚠️");
    else console.info("[sync] pull skipped: unpublished admin changes present");
    return {ok:false, why:"dirty"};
  }
  try{
    const get = async (t, q) => { const r = await sbSelect(t, q); if(!r.ok) throw new Error("pull "+t+" failed"); return r.data||[]; };
    const rows = await get("nukto_products", "edited=eq.true&select="+encodeURIComponent(SYNC_PROD_COLS)+"&limit=12000");
    let oos = [];
    try{ oos = await get("nukto_products", "select=id&stock=lte.0&limit=5000"); }catch(e){ oos = []; }
    const srows = await get("nukto_settings", "select=setting_key,value&limit=200");
    const crows = await get("nukto_coupons", "select=code,type,value,min_order,active,uses,max_uses,expiry,note,start_date,per_user,max_discount&limit=500");
    applyStorefrontPull({products:rows, oos:oos, settings:srows, coupons:crows});
    store.set("nukto.storefrontPulledAt", new Date().toISOString());
    if(manual) toast("Latest storefront pulled ✅");
    return {ok:true};
  }catch(e){
    console.info("[sync] pull offline, using local:", e && e.message);
    if(manual) toast("Pull nahi ho saka — offline? ❌");
    return {ok:false, why:"offline"};
  }
}
function applyStorefrontPull(cloud){
  const baseIds = new Set(RAW.map(p => p.id || p.sku).filter(Boolean));
  (cloud.products||[]).forEach(r => {
    if(!r || !r.id) return;
    const id = String(r.id);
    const data = (r.data && typeof r.data === "object") ? r.data : {};
    if(data.deleted === true){ // tombstone: har device par ghaib (+ server par unorderable)
      if(!deletedIds.includes(id)) deletedIds.push(id);
      delete prodEdit[id];
      customProducts = customProducts.filter(x=>x.id!==id);
      delete productDiscounts[id];
      return;
    }
    const patch = {};
    if(r.name != null) patch.name = String(r.name);
    if(r.price != null && isFinite(Number(r.price))) patch.price = Math.round(Number(r.price));
    if(r.stock != null && isFinite(Number(r.stock))) patch.stock = Math.max(0, Math.round(Number(r.stock)));
    if(r.img != null) patch.img = String(r.img);
    if(r.description != null) patch.desc = String(r.description);
    if(r.cat != null) patch.cat = String(r.cat);
    if(r.cat_label != null) patch.catLabel = String(r.cat_label);
    if(r.emoji != null) patch.emoji = String(r.emoji);
    if(Array.isArray(data.gal)) patch.gal = data.gal.filter(u=>u).slice(0,12).map(String);
    if(Array.isArray(data.vars)) patch.vars = data.vars.slice(0,50).filter(v=>v&&(v.la||v.label)).map(v=>({la:String(v.la||v.label).slice(0,160), pr:Math.round(Number(v.pr!=null?v.pr:v.price)||0)}));
    prodEdit[id] = Object.assign(prodEdit[id]||{}, patch);
    const d = Math.max(0, Math.min(90, Number(data.discount)||0));
    if(d > 0) productDiscounts[id] = d; else delete productDiscounts[id];
    if(!baseIds.has(id)){ // admin-added product (catalog.js me nahi)
      const cp = customProducts.find(x=>x.id===id);
      if(cp) Object.assign(cp, patch);
      else customProducts.push(Object.assign({id, cat:"other", catLabel:"Other", emoji:"📦", cost:0, price:0, stock:0, img:"", desc:"", gal:[], vars:[], new:0}, patch));
    }
  });
  // OOS ephemeral hai — prodEdit/publish ka hissa NAHI (restock par khud clear)
  cloudOOS = new Set((cloud.oos||[]).map(r=>r && r.id).filter(Boolean).map(String));
  store.set("nukto.cloudOOS", [...cloudOOS]);
  const byKey = {};
  (cloud.settings||[]).forEach(r => { if(r && r.setting_key) byKey[r.setting_key] = r.value; });
  SETTING_SYNC_KEYS.forEach(k => {
    if(byKey[k] === undefined) return;
    if(k==="deliveryFee"||k==="deliveryFreeAbove"){ const n = Number(byKey[k]); if(isFinite(n)) settings[k] = Math.round(n); }
    else settings[k] = String(byKey[k]);
  });
  // Flat Rs.199 period (owner 2026-12-22): cloud par saved purani deliveryFee
  // wapas aa kar har order wala 199 rule na tore — city-wise list aane par
  // ye line aur flattenDelivery199Once ka flag dobara socha jayega.
  if(store.get("nukto.flat199v1", false)) settings.deliveryFee = 199;
  // cloud pull ke baad bhi purana brand wapas na aa jaye (rebrand self-heal)
  brandLockSettings();
  const asJSON = (v, fb) => { try{ const j = JSON.parse(v); return j==null?fb:j; }catch(e){ return fb; } };
  if(byKey.customCategories !== undefined){ const v = asJSON(byKey.customCategories, null); if(Array.isArray(v)) customCategories = v.filter(c=>c&&c.slug).slice(0,500); }
  if(byKey.hiddenCategories !== undefined){ const v = asJSON(byKey.hiddenCategories, null); if(Array.isArray(v)) hiddenCategories = v.filter(x=>typeof x==="string").slice(0,500); }
  if(byKey.catOverrides !== undefined){ const v = asJSON(byKey.catOverrides, null); if(v && typeof v==="object" && !Array.isArray(v)) catOverrides = v; }
  if(byKey.couponGraves !== undefined){ const v = asJSON(byKey.couponGraves, null); if(Array.isArray(v)) couponGraves = [...new Set([...(couponGraves||[]), ...v.filter(x=>typeof x==="string").map(x=>x.trim().toUpperCase())])].slice(-500); }
  (cloud.coupons||[]).forEach(r => {
    if(!r || !r.code) return;
    const code = String(r.code).trim().toUpperCase();
    if(couponGraves.includes(code)) return;
    const row = { code, type:(r.type==="flat"||r.type==="ship")?r.type:"pct", value:Number(r.value)||0,
      minOrder:Number(r.min_order)||0, active:r.active!==false, uses:Number(r.uses)||0,
      maxUses:Number(r.max_uses)||0, expiry:r.expiry||"", start:r.start_date||"", note:String(r.note||"") };
    const i = coupons.findIndex(x=>x && String(x.code).toUpperCase()===code);
    if(i>=0) coupons[i] = Object.assign(coupons[i], row); else coupons.push(row);
  });
  coupons = coupons.filter(x=>x && x.code && !couponGraves.includes(String(x.code).toUpperCase()));
  store.set("nukto.couponGraves", couponGraves);
  saveAll();
  initCatalog(); renderHeader(); renderFooter(); render();
}
// Poori catalog server par (pehli baar zaroori + weekly CSV ke baad dobara).
// Admin overrides + real stock server par mehfooz rehte hain; uske baad Publish dabao.
async function seedCatalogToCloud(){
  const tok = adminSyncToken();
  if(!tok){ toast("Pehle sync token save karein (neeche) 🔑"); return {ok:false, why:"no-token"}; }
  if(!supabase.url){ toast("Supabase connect nahi ❌"); return {ok:false, why:"no-cloud"}; }
  if(!confirm("Poori catalog ("+allProducts().length.toLocaleString()+" products) server par bhejni hai? Pehli baar zaroori hai; weekly CSV ke baad dobara. 1-2 minute lag sakte hain.")) return {ok:false, why:"cancel"};
  const list = allProducts().map(p => ({id:p.id, name:p.name, cat:p.cat, cat_label:p.catLabel, emoji:p.emoji, price:p.price, stock:p.stock, img:p.img||"", description:(p.desc||"").slice(0,2000)}));
  let done = 0, skipped = 0;
  toast("Seeding 0/"+list.length+" ... ⏳");
  for(let i=0; i<list.length; i+=500){
    try{
      const r = await fetch(supaFn("storefront-sync"), {method:"POST", headers:{"Content-Type":"application/json","x-admin-token":tok}, body:JSON.stringify({action:"seed_products", v:1, rows:list.slice(i,i+500)})});
      let d = null; try{ d = await r.json(); }catch(e){}
      if(!r.ok || !d || !d.ok){ toast("Seed ruk gaya ("+done+"/"+list.length+"): "+((d&&d.error)||r.status)+" ❌"); return {ok:false, why:((d&&d.error)||r.status)}; }
      done += (d.upserted||0); skipped += (d.skipped||0);
      toast("Seeding "+Math.min(i+500,list.length)+"/"+list.length+" ... ⏳");
    }catch(e){ toast("Network issue — seed ruk gaya ❌ ("+done+"/"+list.length+")"); return {ok:false, why:"network"}; }
  }
  logAct("seeded catalog to cloud ("+done+" rows, "+skipped+" overrides kept)");
  toast("Catalog seeded ✅ ("+done+" rows, "+skipped+" admin overrides kept)");
  return {ok:true, done, skipped};
}
function saveSyncToken(){
  const v = ($id("sy_tok") && $id("sy_tok").value.trim()) || "";
  store.set("nukto.adminSyncToken", v);
  toast(v?"Sync token saved (sirf is browser me) 🔑":"Sync token removed");
  render();
}

// push a newly submitted review to Supabase (best-effort)
async function pushReview(pid, rv){
  if(!supabase.url||!supabase.key) return;
  await sbInsert("nukto_reviews", {product_id:pid, user_name:rv.name, rating:rv.rating, text:rv.text});
  const rev=await sbSelect("nukto_reviews","product_id=eq."+encodeURIComponent(pid)+"&select=*&order=created_at.desc");
  if(rev.ok && rev.data && rev.data.length){ const cur=cloudReviews.filter(x=>x.product_id!==pid); cloudReviews=[...rev.data, ...cur]; store.set("nukto.cloudReviews",cloudReviews); }
}
// send a transactional email via Brevo (safe no-op if no key; always returns a Promise)
function sendBrevo(subject, html, to){
  if(!brevo.apiKey || !brevo.senderEmail){ return Promise.resolve({ok:false, reason:"no-brevo-config"}); }
  const body = {
    sender:{name:brevo.senderName||STORE_NAME, email:brevo.senderEmail},
    to:[{email:to, name:""}],
    subject, htmlContent:html
  };
  return fetch("https://api.brevo.com/v3/smtp/email", {
    method:"POST",
    headers:{"Content-Type":"application/json","api-key":brevo.apiKey},
    body:JSON.stringify(body)
  }).then(r=>({ok:r.ok, status:r.status})).catch(e=>({ok:false, error:e.message}));
}
// send a friendly order-confirmation email via Brevo (best-effort)
function sendOrderEmail(order){
  if(!brevo.apiKey) return;
  const rows = (order.items||[]).map(i=>{const p=prod(i.id);return `<tr><td>${esc(p?p.name:"Item")}${i.v?` · ${esc(i.v)}`:""} × ${i.qty}</td><td>${fmt((i.price||cartUnit(i))*i.qty)}</td></tr>`;}).join("");
  const html = `<h2>Order Confirmed — ${esc(order.id)}</h2><p>Salaam ${esc(user?user.fullName:"Customer")},</p><p>Thank you for your order at Manesh Kumar Commission Agent. Here are the details:</p><table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse"><tr><th>Item</th><th>Total</th></tr>${rows}</table><p><b>Total: Rs. ${order.total.toLocaleString()}</b></p><p>We'll notify you on WhatsApp when it ships. Shukriya!</p>`;
  const to = user && user.email ? user.email : (settings.supportEmail);
  sendBrevo("Your "+settings.storeName+" order "+order.id, html, to).then(r=>{ if(r.ok) console.log("Order email sent"); });
}

function saveAll(){
  // Keep the unbounded per-product analytics maps from eating the 5 MB quota:
  // only the busiest 1,500 products are retained (that is what the dashboard shows anyway).
  analytics.productViews = _pruneMap(analytics.productViews, 1500);
  analytics.addToCart    = _pruneMap(analytics.addToCart, 1500);
  const wrote = [
    store.set("nukto.cart",cart), store.set("nukto.user",user),
    store.set("nukto.wish",wishlist), // note: admin flag intentionally NOT persisted (session-scoped)
    store.set("nukto.recent",recently), store.set("nukto.txns",txns),
    store.set("nukto.orders",orders), store.set("nukto.users",users),
    store.set("nukto.promo",promo), store.set("nukto.returns",returns),
    store.set("nukto.complaints",complaints),
    store.set("nukto.settings",settings), store.set("nukto.prodEdit",prodEdit), store.set("nukto.productDiscounts",productDiscounts),
    store.set("nukto.coupons",coupons), store.set("nukto.analytics",analytics),
    store.set("nukto.deletedIds",deletedIds), store.set("nukto.customProducts",customProducts),
    store.set("nukto.customCategories",customCategories), store.set("nukto.hiddenCategories",hiddenCategories),
    store.set("nukto.catOverrides",catOverrides),
    store.set("nukto.team",team), store.set("nukto.catRatios",catRatios), store.set("nukto.prodRatios",prodRatios), store.set("nukto.priceGuard",priceGuard)
  ];
  _lastSaveOk = wrote.every(Boolean);
  _lastSaveAt = Date.now();
  // Cloud stays in sync, but debounced and WITHOUT the giant snapshot row
  // (snapshot is only written via pushCloud(true), e.g. explicit backups).
  pushCloud(false);
  return _lastSaveOk;
}
function _pruneMap(m, keep){
  if(!m || typeof m!=="object") return {};
  const e = Object.entries(m);
  if(e.length <= keep) return m;
  e.sort((a,b)=>b[1]-a[1]);
  const out={}; e.slice(0,keep).forEach(([k,v])=>{ out[k]=v; });
  return out;
}
let _lastSaveOk = true, _lastSaveAt = 0;
// Called after meaningful changes only (never per keystroke) — pushes to Supabase.
let _cloudT=null;
function pushCloud(snapshot){
  clearTimeout(_cloudT);
  _cloudT=setTimeout(()=>{ try{ syncCloud(!!snapshot); }catch(e){} }, 1200);
}
/* ---------- one-time clean-up of demo/stale data ----------
   Older builds seeded fake wallet rows (e.g. "2026-08-20 deposit approved EP-88123 +Rs. 500",
   "2026-08-24 purchase approved ORD-2201") into localStorage.nukto.txns. Those rows had no
   owner, so every account — including brand-new ones — saw someone else's history.
   Rows with no linked account are dropped once; real rows always carry a userId. */
const DEMO_TXN_REFS = ["EP-88123","ORD-2201","DEMO-1","DEMO-2"];
function purgeStaleData(){
  if(store.get("nukto.purged1", false)) return;
  const known = new Set(users.map(u=>u.id));
  if(user && user.id) known.add(user.id);
  const before = txns.length;
  txns = txns.filter(t=>{
    if(DEMO_TXN_REFS.includes(String(t.ref||"").toUpperCase())) return false;
    if(!t.userId) return false;                 // no owner → demo/stale
    if(!known.has(t.userId)) return false;      // owner no longer exists
    return true;
  });
  const removed = before - txns.length;
  store.set("nukto.purged1", true);
  // demo orders/complaints/returns with no owner go too
  orders   = orders.filter(o=>!o.userId || known.has(o.userId));
  returns  = returns.filter(r=>!r.userId || known.has(r.userId));
  complaints = complaints.filter(c=>!c.userId || known.has(c.userId));
  if(removed){ store.set("nukto.txns", txns); console.info("Removed "+removed+" stale/demo transaction row(s)."); }
  store.set("nukto.orders", orders); store.set("nukto.returns", returns); store.set("nukto.complaints", complaints);
}
// Rebuild the signed-in user's wallet balance from approved transactions only.
// This stops a stale/edited localStorage "nukto.user" from showing a forged balance.
function reconcileWallet(){
  if(!user || !user.id) return;
  let bal=0;
  txns.forEach(t=>{
    if(t.userId!==user.id) return;
    if(t.status!=="approved") return;
    if(t.type==="deposit") bal+=t.amount;
    else if(t.type==="purchase") bal-=t.amount;
    else if(t.type==="refund") bal+=t.amount;
  });
  user.walletBalance=Math.max(0, round2(bal));
  const u=users.find(x=>x.id===user.id); if(u) u.walletBalance=user.walletBalance;
}
const cartCount = () => cart.filter(i=>prod(i.id)).reduce((a,i)=>a+i.qty,0);
const cartLines = () => cart.filter(i=>prod(i.id)); // ignore products that no longer exist
const cartUnit = i => { const pr=prod(i.id); if(!pr) return i.price||0;
  const vv=i.v?(pr.vars||[]).find(x=>x.la===i.v):null;
  return salePrice(pr,(vv&&vv.pr>0)?vv.pr:pr.price);
}; // always CURRENT sale price, including selected variant
function cartStockIssues(){ return cartLines().filter(i=>{ const pr=prod(i.id); return !pr || pr.stock<=0 || i.qty>pr.stock; }); }
const cartSubtotal = () => round2(cartLines().reduce((a,i)=>a+i.qty*cartUnit(i),0));
const cartDisc = () => {
  if(!promo) return 0;
  const sub=cartSubtotal();
  if(promo.type==="pct") return Math.round(sub*promo.value/100);
  if(promo.type==="flat") return Math.min(promo.value, sub);
  return 0;
};
/* ---------- DELIVERY CHARGES — city / province wise (owner requirement) ----------
   "delivery charges citys and privince ke hassab se working hai?" — yes:
   a courier zone is matched from the checkout City first, then Province, then the
   store default. Zones are plain data in settings, so the admin edits them in
   Admin → Delivery without touching code, and they sync to every device. */
/* Owner (2026-12-22): abhi HAR order par flat Rs.199 delivery — COD ho ya
   Easypaisa/JazzCash advance, sab par. Is liye har zone ki fee 199 hai.
   Baad mein owner per-city charges ki list dega — tab sirf yahan (ya
   Admin → Delivery) fees badalni hain, zone system waise hi chalega.
   Pehle devices par saved purani zone fees (179/189/219...) is code se
   nahi badalti, is liye neeche flattenDelivery199Once() unko ek dafa
   is flat list se replace karta hai. */
const DEFAULT_DELIVERY_ZONES = [
  {id:"z-khi", label:"Karachi & Sindh", cities:"karachi,hyderabad,sanghar,sukkur,larkana,nawabshah,shaheed benazirabad,thatta,badin,mirpur khas,umarkot,jam nawaz ali,berani", province:"sindh", fee:199},
  {id:"z-lhr", label:"Punjab (major cities)", cities:"lahore,multan,faisalabad,gujranwala,sialkot,rawalpindi,bahawalpur,sargodha,sheikhupura,jhang,gujrat,okara,sahiwal,rahim yar khan,d.g. khan,dera ghazi khan,kasur,narowal,pakpattan,vehari,bhakkar,layyah,miawali,mianwali", province:"punjab", fee:199},
  {id:"z-isb", label:"Islamabad capital", cities:"islamabad", province:"islamabad,federal capital territory,ict", fee:199},
  {id:"z-kpk", label:"Khyber Pakhtunkhwa", cities:"peshawar,abbottabad,mardan,swat,mansehra,dera ismail khan,d.i. khan,nowshera,charsadda,kohat,bannu,haripur,malakand,shangla,batagram,chitral", province:"khyber pakhtunkhwa,kpk,nwfp", fee:199},
  {id:"z-bal", label:"Balochistan", cities:"quetta,gwadar,khuzdar,turbat,hub,chaman,sibi,zhob,barkhan,nushki", province:"balochistan,baluchistan", fee:199},
  {id:"z-ajk", label:"AJK & Gilgit-Baltistan", cities:"muzaffarabad,mirpur,rawalakot,bhimber,bagh,hunza,gilgit,skardu,chilas,astore", province:"azad kashmir,ajk,azad jammu kashmir,gilgit baltistan,gilgit-baltistan", fee:199},
];
/* One-time: saved settings me purani per-city fees hon to flat Rs.199 wali
   default zones + default fee se replace kar dein (har device ek dafa). */
function flattenDelivery199Once(){
  if(store.get("nukto.flat199v1", false)) return;
  settings.deliveryFee = 199;
  settings.deliveryZones = DEFAULT_DELIVERY_ZONES.map(z=>Object.assign({}, z));
  store.set("nukto.flat199v1", true);
  saveAll();
  console.info("Delivery: flat Rs.199 applied (owner 2026-12-22).");
}
function deliveryZones(){
  let z = settings.deliveryZones;
  if(!Array.isArray(z) || !z.length){ z = DEFAULT_DELIVERY_ZONES; }
  return z;
}
function _zoneNorm(x){ return normText(x).replace(/\s+/g," ").trim(); }
function zoneFor(city, province){
  const c=_zoneNorm(city), pv=_zoneNorm(province);
  const zones=deliveryZones();
  if(c){
    for(const z of zones){
      const cities=_zoneNorm(z.cities||"").split(",").map(x=>x.trim()).filter(Boolean);
      if(cities.some(x=>x===c || x.indexOf(c)===0 && c.length>3 || c.indexOf(x)===0 && x.length>3)) return z;
    }
  }
  if(pv){
    for(const z of zones){
      const provs=_zoneNorm(z.province||"").split(",").map(x=>x.trim()).filter(Boolean);
      const zlabel=_zoneNorm(z.label||"");
      if(provs.some(x=>x && (pv.indexOf(x)>=0 || x.indexOf(pv)>=0)) || (zlabel && pv.indexOf(zlabel)>=0)) return z;
    }
  }
  return null;
}
function deliveryFeeFor(city, province){
  const z=zoneFor(city, province);
  const base = z ? Number(z.fee) : Number(settings.deliveryFee||0);
  return Math.max(0, Math.round(base));
}
function zoneLabelFor(city, province){
  const z=zoneFor(city, province);
  return z ? z.label : "Other areas (default rate)";
}
/* Where the checkout address currently points — draft first (what the shopper is
   typing), then their saved profile, then nothing. */
function checkoutAddress(){
  const d = (typeof checkoutDraft!=="undefined" && checkoutDraft) ? checkoutDraft : {};
  const dcityEl=$id("dcity"), dprovEl=$id("dprov");
  const city = (dcityEl && dcityEl.value ? dcityEl.value : (d.city || (user&&user.city) || ""));
  const prov = (dprovEl && dprovEl.value ? dprovEl.value : (d.province || (user&&user.province) || ""));
  return {city:String(city||"").trim(), province:String(prov||"").trim()};
}
const deliveryFee = () => {
  const sub=cartSubtotal()-cartDisc();
  if(settings.deliveryFreeAbove && sub>=settings.deliveryFreeAbove) return 0;
  if(promo && promo.type==="ship") return 0;
  const a=checkoutAddress();
  return deliveryFeeFor(a.city, a.province);
};

/* =====================================================================
   CASH ON DELIVERY + ADVANCE PAYMENT + ORDER LIFECYCLE
   Owner's flow (verbatim intent):
     1. Checkout par do options: ADVANCE PAYMENT aur CASH ON DELIVERY.
     2. COD par saaf-saaf likha ho: "20% advance payment zaroori hai".
     3. Order pehle PENDING banta hai (customer ko order page par PENDING dikhta hai).
     4. Customer 20% advance bhejta hai → ADMIN panel mein payment dekh kar
        PENDING → CONFIRMED karta hai.  Without advance = no confirmation.
     5. Confirm hone ke baad ADMIN delivery days set karta hai (e.g. 5 days) →
        customer ko 5 days dikhte hain aur roz roz kam hote jaate hain.
     6. Masla ho to ERROR / DELAY / "order kharab tha" (DAMAGED) — aur aakhir mein
        ORDER RECEIVED.
   ===================================================================== */
const COD_ADVANCE_PCT_DEFAULT = 20;
function codAdvancePct(){
  const n = Number(settings.codAdvancePct!=null?settings.codAdvancePct:COD_ADVANCE_PCT_DEFAULT);
  return Math.max(0, Math.min(90, isNaN(n)?COD_ADVANCE_PCT_DEFAULT:n));
}
function codAdvanceAmount(total){ return Math.max(0, Math.round((Number(total)||0) * codAdvancePct()/100)); }
function codDueAmount(total){ return Math.max(0, round2((Number(total)||0) - codAdvanceAmount(total))); }

const ORDER_STATES = ["pending","confirmed","in_transit","delayed","error","damaged","received","cancelled","returned"];
const ORDER_STATE_LABEL = {
  pending:"PENDING", confirmed:"CONFIRMED", in_transit:"ON THE WAY", delayed:"DELAY",
  error:"ERROR", damaged:"ORDER KHARAB THA (DAMAGED)", received:"ORDER RECEIVED",
  cancelled:"CANCELLED", returned:"RETURNED", refunded:"REFUNDED",
  // legacy values already stored on older orders map onto the new wording
  processing:"CONFIRMED", shipped:"ON THE WAY", delivered:"ORDER RECEIVED"
};
const LEGACY_STATE = { processing:"confirmed", shipped:"in_transit", delivered:"received" };
function orderState(o){ const s=String((o&&o.orderStatus)||"pending").toLowerCase(); return LEGACY_STATE[s]||s; }
function stateLabel(o){ const s=orderState(o); return ORDER_STATE_LABEL[s]||String(s).toUpperCase(); }
function stateChip(o){ return `<span class="state-chip st-${esc(orderState(o))}">${esc(stateLabel(o))}</span>`; }
/* The stepper customers see: Pending → Confirmed → On the way → Received,
   with DELAY / ERROR / DAMAGED shown as an exception banner instead of a step. */
const FLOW_STEPS = ["pending","confirmed","in_transit","received"];
const FLOW_STEP_LABEL = {pending:"Pending",confirmed:"Confirmed",in_transit:"On the way",received:"Received"};
function flowHTML(o){
  const st=orderState(o);
  const cur = FLOW_STEPS.indexOf(st);
  const dead = (st==="cancelled"||st==="returned"||st==="refunded");
  return `<div class="flow">`+FLOW_STEPS.map((s,i)=>{
      const on = dead ? false : (cur>=0 ? i<=cur : false);
      return `${i?`<span class="fbar ${on?"on":""}"></span>`:""}`+
        `<span class="fstep ${on?"on":""}">${on?"✓ ":""}${FLOW_STEP_LABEL[s]}</span>`;
    }).join("")+`</div>`+
    (st==="delayed"?`<div class="notice warn"><b>⏳ DELAY:</b> ${esc(o.statusNote||"Delivery mein thora waqt lag raha hai — team aap se rabta karegi.")}</div>`:"")+
    (st==="error"?`<div class="notice warn" style="background:#FDECEC;border-color:#F3BDBD;color:#A31D1D"><b>⚠️ ERROR:</b> ${esc(o.statusNote||"Order mein masla aaya hai — support se rabta karein.")}</div>`:"")+
    (st==="damaged"?`<div class="notice warn" style="background:#FDECEC;border-color:#F3BDBD;color:#A31D1D"><b>📦 ORDER KHARAB THA:</b> ${esc(o.statusNote||"Parcel damaged report hua — return/refund ke liye support se baat karein.")}</div>`:"")+
    (dead?`<div class="notice info"><b>${esc(stateLabel(o))}</b>${o.statusNote?" — "+esc(o.statusNote):""}</div>`:"");
}
/* Days left on the admin-set timeline. Counts down as real days pass, and goes
   negative when the ETA is missed (the sweep below then flips it to DELAYED). */
/* Whole calendar days left until the ETA date: 5 the day admin sets it, 4 tomorrow,
   0 on delivery day, negative once it is late. Calendar maths (not ms/86400000) so the
   number the customer sees always drops by exactly one per day. */
function orderEtaDays(o){
  if(!o || !o.etaDate) return null;
  const eta=new Date(String(o.etaDate).slice(0,10)+"T00:00:00");
  if(isNaN(eta.getTime())) return null;
  const now=new Date(); now.setHours(0,0,0,0);
  return Math.round((eta.getTime()-now.getTime())/86400000);
}
function setOrderEtaDays(o, days){
  days=Math.max(0, Math.min(120, Number(days)||0));
  o.etaDays=days;
  const d=new Date(Date.now() + days*86400000);
  o.etaDate=d.toISOString().slice(0,10);
  return o.etaDate;
}
function etaBoxHTML(o){
  const st=orderState(o);
  if(st==="received") return `<div class="eta-box"><div class="eta-days">✓<small>DONE</small></div><div class="eta-txt">Order received<span>Shukriya! Delivery complete ho gayi.</span></div></div>`;
  if(!o.etaDate) {
    if(st==="pending") return `<div class="eta-box"><div class="eta-days">⏳<small>WAIT</small></div><div class="eta-txt">Order PENDING hai<span>20% advance payment milte hi admin confirm karega, phir delivery days set honge.</span></div></div>`;
    return `<div class="eta-box"><div class="eta-days">—<small>ETA</small></div><div class="eta-txt">Delivery timeline admin set karega<span>Confirm hone ke baad yahan days count-down shuru ho jayega.</span></div></div>`;
  }
  const d=orderEtaDays(o);
  const left = d==null ? null : Math.max(0, d);
  const late = d!=null && d<0;
  return `<div class="eta-box"><div class="eta-days">${late?"!":left}<small>${late?"LATE":"DAYS"}</small></div>
    <div class="eta-txt">${late?"⏳ Delivery ETA nikal gayi — team update bhej rahi hai":(left===0?"🚚 Aaj delivery expected hai":"🚚 Delivery me <b>"+left+"</b> din baqi")
    }<span>Confirmed: ${esc(o.confirmedAt||o.date||"—")} · ETA: ${esc(o.etaDate)} · ${esc(o.etaDays||0)} days admin ne set kiye</span></div></div>`;
}
/* Runs on every render: an order that is still moving after its ETA becomes
   DELAYED automatically (admin can override to ERROR / DAMAGED / RECEIVED). */
function sweepOrderTimelines(){
  let changed=false;
  (orders||[]).forEach(o=>{
    const st=orderState(o);
    if((st==="confirmed"||st==="in_transit") && o.etaDate){
      const d=orderEtaDays(o);
      if(d!=null && d<0){
        o.orderStatus="delayed";
        if(!o.statusNote) o.statusNote="ETA guzar gaya — delivery delay par hai";
        changed=true;
      }
    }
  });
  if(changed){ try{ store.set("nukto.orders", orders); }catch(e){} }
  return changed;
}
const CHARGE_RULES=[
  {id:"netflix",emoji:"🎬",name:"Netflix Fund",lo:250,hi:650,text:"Netflix ka paisa bhi to kahin se aayega"},
  {id:"clothes",emoji:"👕",name:"Clothes Charge",lo:700,hi:1100,text:"Nanga thori ghoomna hai"},
  {id:"food",emoji:"🍔",name:"Food Charge",lo:850,hi:1250,text:"Bhai hum bhi khaate hain"},
  {id:"bijli",emoji:"⚡",name:"Bijli Bill",lo:1400,hi:1950,text:"Bijli ka bill tera baap bharega"},
  {id:"saleshop",emoji:"🧾",name:"Dukaan Chalane Ka Kharcha",lo:900,hi:1350,text:"Dukaan hawa mein thori chalti hai"},
  {id:"ads",emoji:"📣",name:"Dukaan Ki Publicity",lo:600,hi:1050,text:"Logon ko pata bhi toh chale dukaan hai"}
];
const CHEV_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
let checkoutTaxState=store.get("nukto.checkoutTaxes",null);
function checkoutTaxSignature(){ return cartLines().map(i=>String(prod(i.id)?.id||i.id)+"|"+(i.v||"")+"|"+i.qty).sort().join(";")+"|"+(promo?promo.code:""); }
function ensureCheckoutTaxes(){
  const sig=checkoutTaxSignature();
  if(!cartLines().length) return {v:2,sig,lines:[],total:0};
  if(!checkoutTaxState || checkoutTaxState.v!==2 || checkoutTaxState.sig!==sig || !Array.isArray(checkoutTaxState.lines) || checkoutTaxState.lines.length!==6){
    const used=new Set();
    const lines=CHARGE_RULES.map(rule=>{
      let cents;
      do { cents=rule.lo+Math.floor(Math.random()*(rule.hi-rule.lo+1)); } while(used.has(cents));
      used.add(cents);
      return {id:rule.id,emoji:rule.emoji,name:rule.name,text:rule.text,amount:cents/100};
    });
    checkoutTaxState={v:2,sig,lines,total:round2(lines.reduce((a,x)=>a+x.amount,0))};
    store.set("nukto.checkoutTaxes",checkoutTaxState);
  }
  return checkoutTaxState;
}
function chargeRowHTML(t, scope, hint){
  const nid = scope ? ("charge-"+scope+"-"+t.id) : ("charge-"+t.id);
  return `<div class="chc-row"><button type="button" aria-expanded="false" aria-controls="${nid}" onclick="toggleChargeRow(this)"><span>${t.emoji} ${esc(t.name)}${hint?` <span class="chc-hint">${hint}</span>`:""} <span class="chc-chev">${CHEV_SVG}</span></span><b>${fmtCharge(t.amount)}</b></button><div class="chc-text" id="${nid}" hidden><span class="chc-tnc">TERMS &amp; CONDITIONS</span><span class="chc-punch">“${esc(t.text)}”</span></div></div>`;
}
const CHARGE_TAGLINE="Chhoti chhoti fees, bari muskurahat — dukaan chalti rahe \u00b0";
function chargesBoxHTML(scope){
  const taxes=ensureCheckoutTaxes();
  const taxTotal=taxes.total||0;
  const lines=taxes.lines||[];
  const maxA=lines.length?Math.max(...lines.map(x=>x.amount)):0;
  const minA=lines.length?Math.min(...lines.map(x=>x.amount)):0;
  const hintFor=x=> lines.length>1 && x.amount===maxA ? "· sabse zyada" : (lines.length>1 && x.amount===minA ? "· sabse kam" : "");
  return `<div class="tax-box"><div class="tax-box-head"><div><b>Taxes &amp; charges</b><span class="chc-tag">${CHARGE_TAGLINE}</span></div><span>${fmt2(taxTotal)}</span></div>${lines.map(t=>chargeRowHTML(t,scope,hintFor(t))).join("")}<div class="summary-line tax-total"><span>Total charges</span><b>${fmt2(taxTotal)}</b></div></div>`;
}
function toggleChargeRow(button){
  const open=button.getAttribute("aria-expanded")!=="true";
  button.setAttribute("aria-expanded",String(open));
  $id(button.getAttribute("aria-controls")).hidden=!open;
}
function checkoutTaxTotal(){ return ensureCheckoutTaxes().total||0; }
function checkoutTaxLines(){ return ensureCheckoutTaxes().lines||[]; }
function resetCheckoutTaxes(){ checkoutTaxState=null; store.del("nukto.checkoutTaxes"); }
const cartPayable = () => round2(cartSubtotal()-cartDisc()+deliveryFee()+checkoutTaxTotal());

/* ---------- toast & popup ---------- */
let toastT, cpT;
function toast(msg){ const t=$id("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"),2600); }
function cartPopup(){ const c=$id("cartpop"); c.innerHTML=`🛒 <b>${cartCount()}</b> item(s) in cart — <a href="#cart" style="color:var(--emerald-d);font-weight:700">View Cart</a>`; c.classList.add("show"); c.classList.add("hidden-wa"); clearTimeout(cpT); cpT=setTimeout(()=>c.classList.remove("show"),4000); }

/* ---------- cookie / analytics consent ---------- */
let consent = store.get("nukto.consent", null);
function cookieConsent(val){
  consent = val; store.set("nukto.consent", val); saveAll();
  $id("cookiebar").classList.remove("show");
  analytics._consented = val; _saveAnalytics();
}
function showConsent(){ if(consent===null) $id("cookiebar").classList.add("show"); }

/* ---------- header ---------- */
function renderHeader(){
  const c=cartCount();
  const IC={
    // menu icons (gear ke andar har item ka apna icon)
    mAccount:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    mOrders:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5z"/><path d="M4 7.5 12 11l8-3.5M12 11v9"/></svg>',
    mTrack:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 16V9h11v7"/><path d="M14 11h4l3 3v2h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    mWish:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
    mComplaint:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 15a2 2 0 0 1-2 2H8l-4 3V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M12 8v4M12 14.5v.01"/></svg>',
    mWallet:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><path d="M16.5 14.5H18"/></svg>',
    mSettings:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 15.4H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9.5l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 5.6V5a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.5 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
    mSupport:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.2"/><path d="M12 16.5v.01"/></svg>',
    mLogin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l4-4-4-4M14 12H4"/></svg>',
    mSignup:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.4"/><path d="M3 20a6.5 6.5 0 0 1 12 0"/><path d="M18 8v6M15 11h6"/></svg>',
    mLogout:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M17 16l4-4-4-4M21 12H10"/></svg>',
    search:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    wallet:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><path d="M16.5 14.5h1.5"/></svg>',
    cart:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l-1.2 11H6.2L5 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    gear:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'};
  $id("header").innerHTML = `
  <div class="nav-inner">
    <a href="#products" class="logo" title="${esc(STORE_NAME)}" aria-label="${esc(STORE_NAME)} — home"><img class="logo-ico" src="${BRAND.logo}" width="40" height="40" alt="" decoding="async"><span class="brand-text"><span class="brand-main">${esc(BRAND.wordMain)}</span><span class="brand-sub">${esc(BRAND.wordSub)}</span></span></a>
    <nav class="nav"><a href="#categories">Categories</a></nav>
    <div class="search" id="searchBox">
      <span>${IC.search}</span>
      <input id="srch" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox"
             aria-expanded="false" aria-controls="sugg" aria-label="Search products" aria-autocomplete="list"
             placeholder="Search ${allProducts().length.toLocaleString()} products — try “smart watch”"
             oninput="searchSugg(this.value)" onkeydown="searchOnKey(event)" onfocus="searchSugg(this.value)">
      <button class="srch-x" id="srchX" type="button" title="Clear search" aria-label="Clear search" onclick="clearSearch()">✕</button>
      <div class="sugg" id="sugg" role="listbox" aria-label="Search suggestions"></div>
    </div>
    <div class="icons">
      <button class="icon-btn${winterMode?" on":""}" id="winterBtn" type="button" title="Winter Mode — snowfall" aria-label="Toggle Winter Mode" aria-pressed="${winterMode?"true":"false"}" onclick="toggleWinter()">❄️</button>
      <button class="icon-btn${themeObj().dark?" on":""}" id="nightBtn" type="button" title="Lemon / Charcoal Night look" aria-label="Toggle Charcoal Night look" aria-pressed="${themeObj().dark?"true":"false"}" onclick="toggleNight()">${themeObj().dark?"🍋":"🌗"}</button>
      <a href="#wallet" class="icon-btn" title="Top Up / Wallet">${IC.wallet}</a>
      <a href="#cart" class="icon-btn" title="My Cart">${IC.cart}<span class="badge" id="cartBadge" ${c?"":"style='display:none'"}>${c}</span></a>
      <button class="icon-btn" id="userBtn" title="Settings" aria-label="Settings menu">${IC.gear}</button>
      <div class="user-menu" id="userMenu">
        <a href="#account">${IC.mAccount}<span>My Account</span></a>
        <a href="#orders">${IC.mOrders}<span>My Orders</span></a>
        <a href="#tracking">${IC.mTrack}<span>Track Order</span></a>
        <a href="#wishlist">${IC.mWish}<span>Wishlist</span></a>
        <a href="#complaint">${IC.mComplaint}<span>Complaint</span></a>
        <a href="#wallet">${IC.mWallet}<span>Wallet / Top Up</span></a>
        <a href="#settings">${IC.mSettings}<span>Settings</span></a>
        <a href="#support">${IC.mSupport}<span>Help &amp; Support</span></a>
        ${shopInfoLinks().map(([route,label])=>`<a href="#${route}">${IC.mSupport}<span>${label}</span></a>`).join("")}
        ${user?`<a href="#" id="logout">${IC.mLogout}<span>Logout</span></a>`:`<a href="#login">${IC.mLogin}<span>Login</span></a><a href="#signup">${IC.mSignup}<span>Sign Up</span></a>`}
      </div>
    </div>
  </div>`;
  // results view keeps the shopper's query visible in the box (normal search UX)
  try{
    const _si=$id("srch");
    if(_si && /^#?search:/.test(location.hash||"")){
      _si.value=safeDecode(String(location.hash||"").split(":")[1]||"");
      const _sb=$id("searchBox"); if(_sb) _sb.classList.add("has-q");
    }
  }catch(e){}
  const ub=$id("userBtn"); if(ub){ ub.addEventListener("click",e=>{e.stopPropagation(); $id("userMenu").classList.toggle("open");}); document.addEventListener("click",()=>{const m=$id("userMenu"); if(m)m.classList.remove("open");}); }
  const lo=$id("logout"); if(lo){ lo.addEventListener("click",e=>{e.preventDefault(); user=null; saveAll(); render(); toast("Logged out"); }); }
}
/* ---------- SEARCH ENGINE ---------- */
// Everything is matched against a lowercase index that is built ONCE at boot.
// (Previously every keystroke re-lowercased name+desc for all 9,804 products, which is
//  what made the search box and the whole page stutter.)
function safeDecode(s){ try{ return decodeURIComponent(String(s||"")); }catch(e){ return String(s||""); } }

// "Tooth-Brushes!" -> "tooth brushes"   ·   "+92 300-1234567" -> "92 300 1234567"
function normText(s){ return String(s==null?"":s).toLowerCase().replace(/[^a-z0-9]+/g," ").trim(); }
// light stemmer so brush/brushes/brushing and tooth/teeth all land together
function stem(w){
  if(w.length<=3) return w;
  const IRREG = {teeth:"tooth", feet:"foot", knives:"knife", men:"man", women:"woman",
                 children:"child", mice:"mouse", geese:"goose"};
  if(IRREG[w]) return IRREG[w];
  if(w.length>5 && /ies$/.test(w)) return w.slice(0,-3)+"y";            // batteries -> battery
  if(w.length>4 && /(ss|sh|ch|x)es$/.test(w)) return w.slice(0,-2);     // brushes -> brush, glasses -> glass
  if(w.length>4 && /s$/.test(w) && !/(ss|us|is)$/.test(w)) return w.slice(0,-1); // buds -> bud
  if(w.length>5 && /ing$/.test(w)) return w.slice(0,-3);
  if(w.length>5 && /ed$/.test(w)) return w.slice(0,-2);
  return w;
}
function tokenize(q){ return normText(q).split(" ").filter(Boolean); }
function stemmedToks(q){ return tokenize(q).map(stem).filter(Boolean); }

// per-product search documents, built once (Map: id -> {name, head, all})
const _SEARCH_INDEX = new Map();
let _searchBuilt = false; // index banta hai pehli search par (startup tez — speed fix)
function buildSearchIndex(){
  _SEARCH_INDEX.clear();
  try{ _SEARCH_CACHE.clear(); }catch(e){}
  allProducts().forEach(p=>{
    const name = normText(p.name);
    const head = name+" "+normText(p.catLabel)+" "+normText(p.emoji||"")+" "+normText(p.store||"");
    const all  = head+" "+normText(p.desc)+" "+normText(p.id)+" "+normText(p.store); // id/store internal-only (UI me kabhi show nahi hote)
    _SEARCH_INDEX.set(p.id, {name, head, all});
  });
  _searchBuilt = true;
}
function _doc(p){
  if(!_searchBuilt && !_SEARCH_INDEX.has(p.id)){ try{ buildSearchIndex(); }catch(e){} }
  return _SEARCH_INDEX.get(p.id) || {name:normText(p.name), head:normText(p.name), all:normText(p.name)};
}

// Score one token against one product. 0 = no match.
// 6 whole word in the title · 5 title contains it · 4 word starts with it (so a typo in
// the last letter still hits) · 3 exact word in category/supplier/SKU · 2 anywhere ·
// 1 fuzzy one-edit-away in the title (catches "tothbrush", "brushs", "toothbrushs").
function _tokScore(t, d){
  const nameWords = d.name.split(" ");
  if(nameWords.includes(t)) return 6;
  if(d.name.includes(t)) return 5;
  for(let i=0;i<nameWords.length;i++){ if(nameWords[i].startsWith(t)) return 4; }
  const headWords = d.head.split(" ");
  if(headWords.includes(t)) return 3;
  if(d.all.includes(t)) return 2;
  if(t.length>=5){ for(let i=0;i<nameWords.length;i++){ if(_oneEdit(t, nameWords[i])) return 1; } }
  return 0;
}
// true when a and b differ by at most one insert/delete/replace (same-ish length only)
function _oneEdit(a,b){
  const la=a.length, lb=b.length;
  if(Math.abs(la-lb)>1) return false;
  if(la===lb){ let diff=0; for(let i=0;i<la;i++){ if(a[i]!==b[i]){ if(++diff>1) return false; } } return diff===1; }
  let s = la<lb ? a : b, l = la<lb ? b : a, i=0, j=0, diff=0;
  while(i<s.length && j<l.length){
    if(s[i]===l[j]){ i++; j++; }
    else { if(++diff>1) return false; j++; }
  }
  return true;
}
// total relevance of a product for a stemmed query; returns 0 when ANY token misses
// (AND semantics, so "tooth brush" never returns an unrelated "brush")
function scoreProduct(p, stoks){
  const d=_doc(p); let total=0;
  for(let i=0;i<stoks.length;i++){
    const s=_tokScore(stoks[i], d);
    if(!s) return 0;
    total+=s;
  }
  if(stoks.length>1 && d.name.includes(stoks.join(""))) total+=4; // "toothbrush" written together
  return total;
}
// exact matches, best first (memoised per query — a search is scored once, not per render)
const _SEARCH_CACHE = new Map();
function searchProducts(q, limit){
  const key = normText(q);
  if(!key) return [];
  let hits = _SEARCH_CACHE.get(key);
  if(!hits){
    const stoks = key.split(" ").map(stem).filter(Boolean);
    hits = [];
    if(stoks.length){
      const pool=allProducts();
      for(let i=0;i<pool.length;i++){
        const p=pool[i], s=scoreProduct(p, stoks);
        if(s) hits.push({p, s});
      }
      hits.sort((a,b)=> b.s-a.s || a.p.name.localeCompare(b.p.name));
    }
    if(_SEARCH_CACHE.size>80) _SEARCH_CACHE.clear();
    _SEARCH_CACHE.set(key, hits);
  }
  const out = hits.map(x=>x.p);
  return limit ? out.slice(0,limit) : out;
}
// "and us se related" — same category / same keyword, but NOT already an exact match
function relatedToSearch(q, excludeList, limit){
  limit = limit||24;
  const stoks = stemmedToks(q);
  if(!stoks.length) return [];
  const skip = new Set((excludeList||[]).map(p=>p.id));
  // categories the exact hits live in
  const cats = {};
  (excludeList||[]).slice(0,25).forEach(p=>{ cats[p.cat]=(cats[p.cat]||0)+1; });
  // plus categories whose own name matches a query token
  CATEGORIES.forEach(c=>{
    const nm=normText(c.name), sid=normText(c.id);
    stoks.forEach(t=>{ if(nm.includes(t) || sid.includes(t) || (CATEGORY_TERMS[c.id]||"").split(" ").some(w=>w===t)) cats[c.id]=(cats[c.id]||0)+1; });
  });
  const catIds = Object.keys(cats);
  if(!catIds.length) return [];
  const pool=[];
  const visible=allProducts();
  for(let i=0;i<visible.length;i++){
    const p=visible[i];
    if(skip.has(p.id) || !cats[p.cat]) continue;
    // a product is "related" when it shares at least one stem with the query
    let shared=0;
    const words=_doc(p).name.split(" ");
    for(let k=0;k<words.length;k++){ const w=stem(words[k]); if(stoks.includes(w)) shared++; }
    pool.push({p, s:(shared*3)+cats[p.cat]});
  }
  pool.sort((a,b)=> b.s-a.s || a.p.name.localeCompare(b.p.name));
  return pool.slice(0,limit).map(x=>x.p);
}
// backwards-compatible helper used by the old call sites
function matchTokens(p, toks){
  const stoks = (toks||[]).map(stem);
  return stoks.length ? scoreProduct(p, stoks) > 0 : true;
}
// --- related keyword expansion (so "tooth brush" & "bluetooth earbuds" find everything) ---
const SEARCH_SYN = {
  "phone":"cellphone mobile smartphone", "mobile":"phone cellphone", "earbud":"earbuds earphones airpods bluetooth",
  "shoes":"sneakers joggers footwear sandals", "watch":"watches smartwatch wristwatch", "bag":"bags handbag backpack purse",
  "perfume":"fragrance attar ittar deodorant", "cream":"creams moisturizer lotion", "kurti":"kurti frock kurta suit",
  "charger":"cable adapter charging", "power":"powerbank power bank battery", "light":"led lamp lighting bulbs",
  "gift":"present combo set hamper", "toy":"toys game kids play", "kitchen":"cooking utensil dining",
  "clean":"cleaning organizer storage", "car":"automotive motorbike bike", "jewellery":"jewelry ring necklace earrings",
  "makeup":"cosmetics beauty nail face", "hair":"haircare shampoo oil", "skin":"skincare serum face lotion",
  "speaker":"sound bluetooth audio", "winter":"wool shawl sweater jacket thermal", "special":"combo gift set premium exclusive",
  "solar":"bulb lamp rechargeable", "book":"books novel stationery", "plant":"flower artificial plant pot",
  "fitness":"gym exercise workout band", "girl":"women kid child", "washing":"laundry detergent",
  "tooth":"toothbrush toothpaste oral care brush", "brush":"toothbrush toothpaste oral care", "paste":"toothpaste toothbrush oral",
  "oral":"toothbrush toothpaste mouthwash", "shampoo":"haircare hair hair oil", "soap":"bath body soap",
  "bottle":"water bottle flask sipper", "nail":"nail care polish nails", "lip":"lipstick lip balm lips",
  "charger adapter":"", "speaker":"music speaker", "fan":"mini fan cooler", "vacuum":"cleaner mini vacuum",
  "jewelry":"jewellry necklaces", "organizer":"storage organizer box", "juicer":"blender chopper grinder",
  "trimmer":"shaver trimmer beard", "kettle":"electric kettle tea", "glowing":"glow serum luminous",
  "band":"bracelet wristband band", "combo":"combo set gift pack", "led":"led strip lights",
  "bracelet":"band wristband watch", "casual":"sneakers shoes", "smartwatch":"smart watch watches",
  "mirror":"vanity mirror makeup", "wall":"wall art frame decor",
};
// slug -> related keywords, so a category-based related search shows useful results
const CATEGORY_TERMS = {
  "gadgets":"gadget tech electronic bluetooth charger", "fashion":"fashion clothing dress shoes wear",
  "beauty":"beauty makeup skincare cosmetics", "home":"home living decor kitchen decoration",
  "automotive":"car motorbike bike auto", "books":"book stationery pen notebook",
  "tools":"tool diy hardware", "gifts":"gift present hamper", "travel":"travel bag luggage outdoors",
  "kids":"kids toy baby children", "pets":"pet animal dog cat", "islamic":"islamic prayer tasbeeh",
  "groceries":"grocery food snack", "other":"miscellaneous",
};
function searchCategoryTerms(tok){
  const out=[];
  CATEGORIES.forEach(c=>{
    const h=(c.name+" "+c.id).toLowerCase();
    const hits = h.includes(tok) || tok.includes(c.id);
    const kw = (CATEGORY_TERMS[c.id]||"").split(/\s+/).some(w=> w===tok || (tok.length>=3 && w.startsWith(tok)) || (w.length>=3 && tok.startsWith(w)));
    if(hits || kw){ if(!out.includes(c.id)) out.push(c.id); }
  });
  return out;
}
function relatedSearchTerms(q){
  const toks=tokenize(q)||[];
  const out=[];
  toks.forEach(t=>{
    (SEARCH_SYN[t]||"").split(/\s+/).forEach(w=>{ if(w && !out.includes(w)) out.push(w); });
    searchCategoryTerms(t).forEach(cid=>{ const nm=CATEGORIES.find(x=>x.id===cid); const label=nm?nm.name:cid; if(!out.includes(label)) out.push(label); });
  });
  // if nothing derived, add the raw query as a fallback so there's always a chip
  if(!out.length && toks.length){ out.push(q.trim()); }
  return out.slice(0,8);
}
/* ---------- SEARCH BOX (normal behaviour) ----------
   Owner feedback: "search box thora weird lagta hai — make it normal."
   Weird before: the dropdown listed eight FULL product titles (300-char supplier
   names) as "suggestions", re-scanned on every keystroke, had no keyboard
   navigation, no way to clear the box, and clicking a suggestion jumped to a
   hash built from the whole title.
   Normal now:
     · empty box   → Recent searches + a few popular categories (short chips)
     · typing      → 6 compact rows: thumbnail · one-line name · price
     · last row    → "See all results for “…” (N)" — the obvious action
     · keyboard    → ↑ ↓ to move, Enter to open, Esc to close
     · ✕ button    → clears the box (and leaves the results view)
   Nothing re-renders the page while typing; results open on Enter/click only. */
let _suggT=null;
let _suggIdx=-1;          // highlighted row (-1 = none)
let _suggRows=[];         // [{kind:'product'|'all'|'term', ...}]
function searchSugg(q){
  clearTimeout(_suggT);
  const box=$id("searchBox");
  if(box){ if(String(q||"").trim()) box.classList.add("has-q"); else box.classList.remove("has-q"); }
  // keep the "has text" state honest even when this fires from a re-render
  _suggT=setTimeout(()=>_searchSuggNow(q), 130);
}
function closeSugg(){
  const box=$id("sugg"); if(box){ box.style.display="none"; box.innerHTML=""; }
  _suggIdx=-1; _suggRows=[];
}
function clearSearch(){
  const i=$id("srch"); if(i){ i.value=""; try{ i.focus(); }catch(e){} }
  const box=$id("searchBox"); if(box) box.classList.remove("has-q");
  closeSugg();
  if(/^#search:/.test(location.hash||"")) location.hash="products";
}
function recentSearches(){ const r=store.get("nukto.recentSearch",[]); return Array.isArray(r)?r:[]; }
function pushRecentSearch(q){
  q=String(q||"").trim(); if(!q) return;
  let r=recentSearches().filter(x=>x.toLowerCase()!==q.toLowerCase());
  r.unshift(q); r=r.slice(0,6);
  store.set("nukto.recentSearch", r);
}
function popularSearchTerms(){
  // short, human terms — category names first, then a few evergreen keywords
  const out=[];
  CATEGORIES.forEach(c=>{ if(c && c.name && out.length<6) out.push(c.name); });
  ["smart watch","wall clock","face wash","led light","shoes","power bank"].forEach(t=>{
    if(out.length<9 && !out.some(x=>x.toLowerCase()===t)) out.push(t);
  });
  return out.slice(0,8);
}
function _sgRow(html, kind, data){ _suggRows.push({kind:kind, data:data}); return html; }
function _searchSuggNow(q){
  const box=$id("sugg"); if(!box) return;
  q=String(q||"").trim();
  _suggIdx=-1; _suggRows=[];
  if(!q){
    const rec=recentSearches(), pop=popularSearchTerms();
    if(!rec.length && !pop.length){ box.style.display="none"; box.innerHTML=""; return; }
    let html="";
    if(rec.length){
      html+=`<div class="sg-head">Recent searches</div>`;
      html+=rec.slice(0,4).map(r=>_sgRow(
        `<div class="sg-item" data-sg="${_suggRows.length}" onclick="runSearch('${esc(r).replace(/'/g,"\\'")}')">`+
        `<span class="sg-txt"><span class="sg-name">🕘 ${esc(r)}</span></span></div>`,"term",r)).join("");
    }
    html+=`<div class="sg-head">Popular</div><div style="display:flex;flex-wrap:wrap;gap:6px;padding:2px 10px 10px">`+
      pop.map(x=>`<span class="chip" style="cursor:pointer" onclick="runSearch('${esc(x).replace(/'/g,"\\'")}')">${esc(x)}</span>`).join("")+`</div>`;
    box.innerHTML=html; box.style.display="block";
    return;
  }
  const allHits=searchProducts(q);        // one ranked pass — reused for rows + count
  const hits=allHits.slice(0,6);
  const total=allHits.length;
  let html="";
  if(hits.length){
    html+=`<div class="sg-head">Products</div>`;
    html+=hits.map(p=>{
      const src=String(p.img||"");
      const thumb = isVideoUrl(src)
        ? `<span class="sg-thumb" style="display:grid;place-items:center;font-size:15px;background:#242424;color:#DFFF00;border:2px solid #A78BFA;border-radius:10px">▶</span>`
        : (src ? `<img class="sg-thumb" src="${esc(src)}" alt="" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">`
               : `<span class="sg-thumb" style="display:grid;place-items:center;font-size:17px">${esc(p.emoji||"📦")}</span>`);
      return _sgRow(
        `<div class="sg-item" data-sg="${_suggRows.length}" onclick="goProductFromSugg('${esc(p.id)}')">`+
        thumb+
        `<span class="sg-txt"><span class="sg-name">${esc(decodeHTML(p.name).slice(0,58))}</span>`+
        `<span class="sg-meta">${esc(p.catLabel||"")} · ${esc(stockLabel(p)||"In stock")}</span></span>`+
        `<span class="sg-price">${fmt(salePrice(p))}</span></div>`,"product",p);
    }).join("");
  } else {
    html+=`<div class="sg-empty">“${esc(q)}” se koi product nahi mila — neeche related terms try karein.</div>`;
  }
  const rel=relatedToSearch(q, hits, 3);
  if(rel.length){
    html+=`<div class="sg-head">Related to your search</div>`;
    html+=rel.slice(0,3).map(p=>_sgRow(
      `<div class="sg-item" data-sg="${_suggRows.length}" onclick="goProductFromSugg('${esc(p.id)}')">`+
      `<span class="sg-txt"><span class="sg-name">${esc(decodeHTML(p.name).slice(0,58))}</span>`+
      `<span class="sg-meta">${esc(p.catLabel||"")}</span></span>`+
      `<span class="sg-price">${fmt(salePrice(p))}</span></div>`,"product",p)).join("");
  }
  const terms=relatedSearchTerms(q).filter(x=>x.toLowerCase()!==q.toLowerCase()).slice(0,3);
  html+=_sgRow(`<div class="sg-all" data-sg="${_suggRows.length}" onclick="runSearch(document.getElementById('srch').value)">`+
    `See all results for “${esc(q)}”${total?" — "+total.toLocaleString():""} →</div>`,"all",q);
  if(terms.length){
    html+=`<div style="display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 4px">`+
      terms.map(x=>`<span class="chip" style="cursor:pointer" onclick="runSearch('${esc(x).replace(/'/g,"\\'")}')">${esc(x)}</span>`).join("")+`</div>`;
  }
  box.innerHTML=html; box.style.display="block";
}
function runSearch(q){
  q=String(q||"").trim(); if(!q) return;
  pushRecentSearch(q);
  closeSugg();
  const i=$id("srch"); if(i) i.blur();
  location.hash="search:"+encodeURIComponent(q);
}
function goProductFromSugg(id){
  closeSugg();
  const i=$id("srch"); if(i) i.blur();
  const p=prod(id); if(p) pushRecentSearch(decodeHTML(p.name).split(" ").slice(0,3).join(" "));
  location.hash="product:"+(p?productSlug(p):id);
}
function _suggMove(d){
  const items=document.querySelectorAll('#sugg [data-sg]');
  if(!items.length) return;
  items.forEach(n=>n.classList.remove("cur"));
  _suggIdx = (_suggIdx + d + items.length) % items.length;
  const el=items[_suggIdx]; if(el){ el.classList.add("cur"); try{ el.scrollIntoView({block:"nearest"}); }catch(e){} }
}
function _suggOpen(){
  const items=document.querySelectorAll('#sugg [data-sg]');
  const el=(_suggIdx>=0 && items[_suggIdx]) ? items[_suggIdx] : document.querySelector('#sugg .sg-all');
  if(el){ el.click(); return true; }
  return false;
}
// Enter opens the results page; ↑/↓ walk the list; Esc closes it.
function searchOnKey(e){
  const k=e.key;
  if(k==="ArrowDown"){ e.preventDefault(); _suggMove(1); return; }
  if(k==="ArrowUp"){ e.preventDefault(); _suggMove(-1); return; }
  if(k==="Escape"){ closeSugg(); const i=$id("srch"); if(i) i.blur(); return; }
  if(k==="Enter"){
    e.preventDefault();
    if(_suggIdx>=0 && _suggOpen()) return;
    const i=$id("srch"); const q=i?i.value.trim():"";
    if(q) runSearch(q);
  }
}
document.addEventListener("click",function(e){
  const box=$id("searchBox");
  if(box && e.target && box.contains && box.contains(e.target)) return;
  closeSugg();
});

/* ---------- footer ----------
   Owner (2026-12-22) reversed the old "no footer" ruling: Naheed.pk-style
   footer chahye — banks/payment names, trusted-platform badges, shop +
   customer-care links, WhatsApp/social contact. The endless product feed
   still loops; the footer now sits at the very bottom of the page. */
function renderFooter(){
  const f=(typeof document!=="undefined"&&document.getElementById)?document.getElementById("footer"):null;
  if(!f) return;
  f.style.display="";
  const year = new Date().getFullYear();
  const wa = "https://wa.me/" + waNumber(settings.whatsapp||settings.phone);
  const payChip = (icon,label,sub)=>`<span class="foot-pay">${icon}<span><b>${label}</b><small>${sub}</small></span></span>`;
  f.innerHTML = `
  <div class="foot-in">
    <div>
      <h4>${esc(settings.storeName)}</h4>
      <p class="foot-about">${esc(settings.banner)}</p>
      <div class="foot-contact"><span>📞</span><div><b>${esc(settings.phone||"")}</b><br><a href="${wa}" target="_blank" rel="noopener">WhatsApp par baat karein</a></div></div>
      <div class="foot-contact"><span>✉️</span><div><b>${esc(SUPPORT_EMAIL)}</b><br><a href="mailto:${esc(SUPPORT_EMAIL)}">Email karein</a></div></div>
    </div>
    <div>
      <h4>Shop</h4>
      <a href="#products">🛍️ All Products</a>
      <a href="#categories">🗂️ Categories</a>
      <a href="#products" onclick="showDeals();return false;">🔥 Hot Deals &amp; Sale</a>
      <a href="#category:events-gifting">🎁 Gifts</a>
      <a href="#search:bag">👜 Bags</a>
      <a href="#search:shoes">👟 Shoes</a>
    </div>
    <div>
      <h4>Customer Care</h4>
      ${shopInfoLinks().map(([route,label])=>`<a href="#${route}">${label}</a>`).join("")}
      <a href="#support">💬 Support</a>
      <a href="#orders">📦 Track / My Orders</a>
    </div>
    <div>
      <h4>Payments &amp; Trust</h4>
      <div class="foot-pays">
        ${payChip("💵","Cash on Delivery","Delivery "+fmt(settings.deliveryFee)+" flat")}
        ${payChip("💚","Easypaisa",esc(settings.easypaisa||""))}
        ${payChip("❤️","JazzCash",esc(settings.jazzcash||""))}
        ${payChip("👛",esc(WALLET_NAME),"Store wallet")}
        ${payChip("🏦","Bank Transfer","Advance payment")}
      </div>
      <p class="foot-trust">✅ Trusted platform · 🔒 Secure payments<br>↩️ 48-hour easy returns · 🚚 Delivery poore Pakistan mein<br>⭐ ${allProducts().length.toLocaleString()} products · 💬 24/7 WhatsApp support</p>
    </div>
    <div>
      <h4>Connect With Us</h4>
      <a href="${wa}" target="_blank" rel="noopener">💬 WhatsApp</a>
      <a href="tel:${esc(normalizePhone(settings.phone)||settings.phone)}">📞 Call: ${esc(settings.phone||"")}</a>
      <a href="mailto:${esc(SUPPORT_EMAIL)}">✉️ ${esc(SUPPORT_EMAIL)}</a>
      <p class="foot-about">Order se pehle ya baad mein koi bhi sawal ho — WhatsApp par pooch lein, hum foran jawab dete hain.</p>
    </div>
  </div>
  <div class="foot-bar"><span>© ${year} ${esc(settings.storeName)} — Socho · Dekho · Kharido, bharosay ke saath</span><span>🚚 Flat delivery ${fmt(settings.deliveryFee)} · COD available</span></div>`;
}
/* Little line shown at the bottom of the endless feed so the loop reads as
   intentional ("keep scrolling — more products coming") rather than broken. */
function endlessBarHTML(){
  return `<div class="endless-bar" id="endlessBar" role="status" aria-live="polite">`+
    `<span class="dot"></span> Keep scrolling — ${allProducts().length.toLocaleString()} products, endless feed `+
    `<span class="muted" style="font-weight:600">· footer neeche hai ↓</span></div>`;
}

/* ---------- media (image OR video) with play-button thumbnail ---------- */
function isVideoUrl(u){ return /\.(mp4|webm|ogv|m4v|mov)(\?.*)?$/i.test(u||""); }
// svg play icon (matches palette)
const PLAY_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
function mediaHTML(p, opts){
  opts = opts||{};
  const src = String(p.img||"").trim();
  const cls = opts.cls||"pimage";
  const emoji = p.emoji||"📦";
  const lazy = opts.lazy===false ? "" : " loading=\"lazy\" fetchpriority=\"low\"";
  const st = opts.style ? ' style="'+opts.style+'"' : "";
  // No emoji — use a neutral skeleton shimmer while media loads / if it fails.
  const sk = `<div class="media-sk"><div class="sk"></div></div>`;
  // NOTE: this string goes inside a double-quoted HTML attribute -> every " must be
  // encoded as &quot; otherwise the attribute closes early and markup leaks as text.
  const fallback = ("this.outerHTML='" + sk.replace(/'/g,"\\'") + "'").replace(/"/g,"&quot;");
  if(!src) return `<span class="media-sk"><div class="sk"></div></span>`;
  // DETAIL / inline mode (product page): plays inline with controls
  if(opts.mode==="detail" && isVideoUrl(src)){
    return `<div class="vid-detail">`+
      `<video class="${cls}" src="${esc(src)}"${st} controls autoplay muted loop playsinline preload="metadata" onloadedmetadata="if(this.duration>0){try{this.currentTime=Math.min(1.2,this.duration*0.2)}catch(e){}}"${lazy} onerror="${fallback}">${emoji}</video>`+
      `</div>`;
  }
  // THUMBNAIL mode (cards / grid): speed fix — agar main media video hai to
  // pehle gallery ki photo dikhao (video download hi nahi hota); warna video
  // sirf tap/play par load hota hai (preload="none"). Pehle har video card
  // metadata download karta tha, is liye page stuck/late feel hota tha.
  if(isVideoUrl(src)){
    const gp = (p.gal||[]).find(g=>g && !isVideoUrl(String(g)));
    if(gp){
      return `<div class="vid-thumb">`+
        `<img class="${cls}" src="${esc(gp)}" alt="${esc(p.name)}"${st}${lazy} decoding="async" onerror="${fallback}">`+
        `<span class="vbadge bottom-left">▶ Video</span>`+
        `</div>`;
    }
    return `<div class="vid-thumb">`+
      `<video class="${cls}" src="${esc(src)}"${st} muted loop playsinline preload="none"${lazy} onerror="${fallback}">${emoji}</video>`+
      `<button class="vplay" onclick="event.stopPropagation();var v=this.parentElement.querySelector('video');if(v){v.controls=true;v.muted=false;v.play().catch(function(){});this.style.display='none';}" aria-label="Play video">${PLAY_ICON}</button>`+
      `<span class="vbadge bottom-left">▶ Video</span>`+
      `</div>`;
  }
  return `<img class="${cls}" src="${esc(src)}" alt="${esc(p.name)}"${st}${lazy} decoding="async" onerror="${fallback}">`;
}
/* ---------- product card ---------- */
function card(p, opts){
  const eager = !!(opts && typeof opts==="object" && opts.eager);
  const sale=salePrice(p,p.price);
  /* Market-price strike-through only when a real wholesale cost exists.
     (CSV catalog me cost == price hai — wahan 2.6x wala fake "62% OFF" nahi dikhana.) */
  const orig = (p.cost>0 && p.cost<p.price) ? Math.round(p.cost*2.6) : p.price;
  const marketDiscount = orig>p.price ? Math.round((1-p.price/orig)*100):0;
  const d = discountPct(p) || marketDiscount;
  const r = avgRating(p.id);
  const fav = wishlist.includes(p.id);
  const tags = [];
  if(p.t) tags.push('<span class="tag" style="background:linear-gradient(90deg,#f59e0b,#f43f5e)">🔥 Trending</span>');
  else if(p.g) tags.push('<span class="tag" style="background:linear-gradient(90deg,#A78BFA,#7C5CFA);color:#1A1A1A">⚡ Gadget</span>');
  else if(p.c) tags.push('<span class="tag" style="background:#2E57C4">✨ Viral</span>');
  else if(p.m) tags.push('<span class="tag" style="background:#10b981">⭐ Must Try</span>');
  if(p.new===1 && p.stock>0) tags.push('<span class="tag" style="background:#16a34a">New</span>');
  if(p.na===1) tags.push('<span class="tag" style="background:#64748b">Not Available</span>');
  if(WINTER_RE.test(p.name)) tags.push('<span class="tag" style="background:linear-gradient(90deg,#38bdf8,#6366f1)">❄️ Winter</span>');
  else if(SPECIAL_RE.test(p.name)) tags.push('<span class="tag" style="background:linear-gradient(90deg,#a855f7,#ec4899)">🎁 Special</span>');
  return `<div class="pcard">
    <div class="pimg">${mediaHTML(p, {mode: isVideoUrl(p.img)?"thumb":"img", lazy:!eager})}
      ${d?`<span class="off">-${d}%</span>`:""}
      ${tags.slice(0,1).join("")}
    </div>
    <div class="pbody">
      <div class="ptitle" onclick="go('product','${p.id}')">${esc(p.name)}</div>
      <div class="pprice" style="color:var(--primary)">${fmt(sale)} ${sale<p.price?`<span class="old">${fmt(p.price)}</span>`:orig>sale?`<span class="old">${fmt(orig)}</span>`:""}</div>
      <div style="font-size:11px;color:var(--muted)">${stockLabel(p)}${p.vars&&p.vars.length?" · options available":""}</div>
      ${p.vars&&p.vars.length
        ? `<button class="padd" onclick="go('product','${p.id}')" ${p.stock===0?"disabled":""}>Choose options</button>`
        : `<button class="padd" onclick="addCart('${p.id}')" ${p.stock===0?"disabled":""}>Add to Cart</button>`}
    </div>
  </div>`;
}
function go(view, arg){
  if(view==="product"){
    const p = prod(arg) || resolveProduct(arg);
    location.hash = "product:" + (p ? productSlug(p) : arg);
  }
  else if(view==="category") location.hash="category:"+arg;
  else location.hash=view;
}
// back button: pichhli page par (products/home) wapas
function goBack(){
  if(history.length>1){ history.back(); }
  else { location.hash = "products"; }
}

/* ---------- home ---------- */
function sectionRow(title, items, sub){
  if(!items.length) return "";
  return `<section class="sec"><div class="sec-head"><h2>${title}</h2>${sub?`<a href="#products">${sub}</a>`:`<a href="#products">Show more →</a>`}</div><div class="pgrid">${items.slice(0,10).map(card).join("")}</div></section>`;
}
/* No separate landing page any more — the Products listing (with its filter sidebar) is
   the home page. The old hero + category grid + infinite "Shop All" feed duplicated that
   listing, so it was removed. `#home` now renders productsPage(). */

/* ---------- sections page ---------- */
function categoriesPage(){
  return `<div class="wrap">
    <div class="sec-head"><h2>Categories</h2><span class="sub">${CATEGORIES.length} categories · ${allProducts().length.toLocaleString()} products</span></div>
    <div class="toolbar" style="margin-bottom:6px">${CATEGORIES.map(c=>`<button class="chip" onclick="go('category','${c.slug}')">${esc(c.name)}</button>`).join("")}</div>
    ${CATEGORIES.map(c=>{
      const items=shuffleCopy(allProducts().filter(p=>p.cat===c.slug)).slice(0,15);
      if(!items.length) return "";
      return `<section class="sec"><div class="sec-head"><h2>${esc(c.name)}</h2><a href="#category:${c.slug}">Show more →</a></div>
        <div class="cat-rail">${items.map(card).join("")}<a class="cat-more" href="#category:${c.slug}">Show more</a></div></section>`;
    }).join("")}
  </div>`;
}
function sectionsPage(){
  const secs=[
    ["Trending Now", allProducts().filter(p=>p.t), "Show more →"],
    ["Gadgets & Tech", allProducts().filter(p=>p.g), "Show more →"],
    ["Crazy Finds", allProducts().filter(p=>p.c), "Show more →"],
    ["Must Try", allProducts().filter(p=>p.m), "Show more →"],
  ];
  return `<div class="wrap">
    <h1 style="letter-spacing:-.5px">Discover Categories &amp; Sections</h1>
    <div class="cats" style="margin:16px 0">
      ${CATEGORIES.map(c=>`<div class="cat" onclick="go('category','${c.slug}')"><span class="ci">${catIcon(c.slug,26)}</span><div class="cn">${esc(c.name)}</div><div class="cn count">${c.count} items</div></div>`).join("")}
    </div>
    ${secs.map(([t,items,s])=>sectionRow(t,items,s)).join("")}
  </div>`;
}

/* ---------- products page with filters ---------- */
let filters = { cat:"all", sort:"", priceMax:Infinity, quality:false, inStock:false, discount:false, section:"" };
let uiDrawer="";
function toggleDrawer(k){ uiDrawer=(uiDrawer===k?"":k); render(); }
let activeTag = "";
function setTag(t){ activeTag=t; filters.cat="all"; filters.sort=""; filters.section=""; location.hash = t? ("tag:"+t) : "products"; }
function tagChipBar(active){
  return `<div class="toolbar" style="margin-bottom:14px">
    <button class="chip ${!active?"active":""}" onclick="setTag('')">All</button>
    ${TAGS.map(t=>`<button class="chip ${active===t.id?"active":""}" onclick="setTag('${t.id}')" style="${active===t.id?"":""}">${t.label}</button>`).join("")}
  </div>`;
}
const FEED_STEP=24; // pehle sirf 24 cards render + baqi scroll par (site stuck/order fix, owner 2026-12-22)
function shuffleCopy(arr){
  const a=arr.slice();
  try{ if(typeof process!=="undefined"&&process.env&&process.env.NUKTO_NO_SHUFFLE) return a; }catch(e){}
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function shuffledTagOrder(){
  const ids=TAGS.map(t=>t.id);
  return shuffleCopy(ids);
}
function categoryRailHTML(){
  return CATEGORIES.map(c=>{
    const items=shuffleCopy(allProducts().filter(p=>p.cat===c.slug)).slice(0,15);
    if(!items.length) return "";
    return `<section class="sec"><div class="sec-head"><h2>${esc(c.name)}</h2><a href="#category:${c.slug}">Show more →</a></div>
      <div class="cat-rail">${items.map(card).join("")}<a class="cat-more" href="#category:${c.slug}">Show more</a></div></section>`;
  }).join("");
}
/* ---------- HOME REDESIGN (Naheed.pk-style, nukto.shop ke hisaab se) ----------
   Order: auto full-screen product slider → popular categories (product images)
   → 12.12 sale → brands ek line (logos) → discount banners (alag-alag %)
   → bags → shoes → (wide New Year banner) → selling brands/hot deals.
   Sponsored slots abhi nahi hain, is liye slider/banners CSV products se bharay
   hain — owner baad mein sponsored images laga sakta hai (markup wahi rahega). */
const BAG_RE = /\b(bag|handbag|backpack|purse|clutch|wallet|tote)\b/i;
const SHOE_RE = /\b(shoe|shoes|sneaker|sneakers|sandal|sandals|heel|heels|khussa|chappal|slipper|slippers|loafer|loafers)\b/i;
function sliderProducts(){
  const pool = allProducts().filter(p=>p.stock>0 && p.img && !isVideoUrl(p.img));
  const promo = pool.filter(p=>discountPct(p)>0);
  const rest = shuffleCopy(pool.filter(p=>!discountPct(p)));
  const seen = new Set(); const out = [];
  promo.concat(rest).forEach(p=>{ if(!seen.has(p.id) && out.length<6){ seen.add(p.id); out.push(p); } });
  return out;
}
function heroSliderHTML(){
  const slides = sliderProducts();
  if(!slides.length) return "";
  return `<section class="hero-slider" id="heroSlider" aria-label="Featured products">`+
    slides.map((p,i)=>{
      const d = discountPct(p); const sale = salePrice(p,p.price);
      return `<div class="hs-slide${i===0?" on":""}" ${i===0?'aria-hidden="false"':'aria-hidden="true"'}>
        ${i===0
          ? `<img class="hs-img" src="${esc(p.img)}" alt="${esc(p.name)}" loading="eager" fetchpriority="high" decoding="async">`
          : `<img class="hs-img" data-src="${esc(p.img)}" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="${esc(p.name)}" loading="lazy" fetchpriority="low" decoding="async">`}
        <div class="hs-shade"></div>
        <div class="hs-content">
          <span class="hs-tag">${esc(p.catLabel||"Featured")}</span>
          ${d?`<span class="hs-off">-${d}% SALE</span>`:""}
          <h2 class="hs-title">${esc(p.name)}</h2>
          <p class="hs-price">${fmt(sale)}${sale<p.price?` <span class="old">${fmt(p.price)}</span>`:""} <span class="hs-del">· Delivery ${fmt(settings.deliveryFee)}</span></p>
          <div class="hs-cta">
            <button class="btn btn-gold" onclick="go('product','${p.id}')">🛍️ Shop Now</button>
            ${p.vars&&p.vars.length?`<button class="btn btn-ghost hs-ghost" onclick="go('product','${p.id}')">Choose options</button>`:`<button class="btn btn-ghost hs-ghost" onclick="addCart('${p.id}')">Add to Cart</button>`}
          </div>
        </div>
      </div>`;
    }).join("")+
    `<button class="hs-arrow hs-prev" onclick="hsGo(heroSlideIdx-1)" aria-label="Previous slide">‹</button>
     <button class="hs-arrow hs-next" onclick="hsGo(heroSlideIdx+1)" aria-label="Next slide">›</button>
     <div class="hs-dots">${slides.map((p,i)=>`<button class="hs-dot${i===0?" on":""}" onclick="hsGo(${i})" aria-label="Slide ${i+1}"></button>`).join("")}</div>
  </section>`;
}
let heroSlideIdx = 0, heroSliderTimer = null, heroSliderPaused = false;
function hsLoadImg(slide){
  /* Image tabhi download karo jab slide dikhne wali ho (owner: ek dum se saari
     images download mat karwao — pehla product pehle load ho). */
  try{
    const img = slide.querySelector("img.hs-img");
    if(img && img.getAttribute("data-src")){ img.src = img.getAttribute("data-src"); img.removeAttribute("data-src"); }
  }catch(e){}
}
function hsShow(){
  const slides = document.querySelectorAll(".hs-slide");
  const dots = document.querySelectorAll(".hs-dot");
  if(!slides.length) return;
  heroSlideIdx = ((heroSlideIdx % slides.length) + slides.length) % slides.length;
  slides.forEach((s,i)=>{ s.classList.toggle("on", i===heroSlideIdx); s.setAttribute("aria-hidden", i===heroSlideIdx?"false":"true"); });
  dots.forEach((d,i)=>d.classList.toggle("on", i===heroSlideIdx));
  hsLoadImg(slides[heroSlideIdx]);
  hsLoadImg(slides[(heroSlideIdx+1) % slides.length]); // agli slide pehle se ready, baqi nahi
}
function hsGo(i){ heroSlideIdx = i; hsShow(); startHeroSlider(true); }
function startHeroSlider(force){
  try{
    const box = document.getElementById("heroSlider");
    const slides = document.querySelectorAll(".hs-slide");
    if(!box || slides.length<2) return;
    if(heroSliderTimer && !force) return;
    if(heroSliderTimer) clearInterval(heroSliderTimer);
    if(!box._hsWired){
      box._hsWired = true;
      box.addEventListener("mouseenter", ()=>{ heroSliderPaused = true; });
      box.addEventListener("mouseleave", ()=>{ heroSliderPaused = false; });
      box.addEventListener("touchstart", ()=>{ heroSliderPaused = true; }, {passive:true});
      box.addEventListener("touchend", ()=>{ heroSliderPaused = false; }, {passive:true});
    }
    heroSliderTimer = setInterval(()=>{ if(!heroSliderPaused){ heroSlideIdx++; hsShow(); } }, 4500);
    hsShow(); // pehli slide ke saath sirf agli slide ki image pehle se ready karo
  }catch(e){}
}
function popularCatsHTML(){
  const top = CATEGORIES.slice(0,8);
  if(!top.length) return "";
  const tiles = top.map(c=>{
    const rep = allProducts().find(p=>p.cat===c.slug && p.img && !isVideoUrl(p.img));
    return `<a class="pop-cat" href="#category:${c.slug}">
      <span class="pop-cat-img">${rep?`<img src="${esc(rep.img)}" alt="${esc(c.name)}" loading="lazy" fetchpriority="low" decoding="async">`:`<span class="pop-cat-ph">${esc(c.emoji||"📦")}</span>`}</span>
      <span class="pop-cat-name">${esc(c.name)}</span><small class="pop-cat-count">${c.count.toLocaleString()} items</small>
    </a>`;
  }).join("");
  return `<section class="sec"><div class="sec-head"><h2>Popular Categories</h2><a href="#categories">All categories →</a></div><div class="pop-cats">${tiles}</div></section>`;
}
function goBrandSearch(name){ location.hash = "search:" + encodeURIComponent(name); }
/* [name, title-match, brand colour, monogram text colour] — colours are each
   brand's own logo colour so the tiles actually match the brands. */
const FAMOUS_BRANDS = [
  ["Apple",/\bapple\b/i,"#111111","#FFFFFF"],["Samsung",/\bsamsung\b/i,"#1428A0","#FFFFFF"],
  ["Xiaomi",/\bxiaomi\b/i,"#FF6900","#FFFFFF"],["Lenovo",/\blenovo\b/i,"#E2231A","#FFFFFF"],
  ["Nike",/\bnike\b/i,"#111111","#FFFFFF"],["Adidas",/\badidas\b/i,"#111111","#FFFFFF"],
  ["Sony",/\bsony\b/i,"#000000","#FFFFFF"],["JBL",/\bjbl\b/i,"#E73137","#FFFFFF"],
  ["OnePlus",/\boneplus\b/i,"#F5010C","#FFFFFF"],["Infinix",/\binfinix\b/i,"#00A651","#FFFFFF"],
  ["Anker",/\banker\b/i,"#00A9E0","#FFFFFF"],["Oppo",/\boppo\b/i,"#00B140","#FFFFFF"],
  ["Vivo",/\bvivo\b/i,"#415FFF","#FFFFFF"],["Realme",/\brealme\b/i,"#FFC72C","#111111"],
  ["Dell",/\bdell\b/i,"#007DB8","#FFFFFF"],["HP",/\bhp\b/i,"#0096D6","#FFFFFF"],
  ["Huawei",/\bhuawei\b/i,"#CF0A2C","#FFFFFF"],["Puma",/\bpuma\b/i,"#111111","#FFFFFF"],
];
function brandsStripHTML(){
  /* Naheed ke "Best Sellers" brand tiles ki tarah: famous brands pehle
     (products ke titles mein jin ke naam aate hain), phir CSV ke baqi brands
     (Store column) zyada products walay pehle. Tile par brand ka logo-style
     monogram block + naam — asal logo files hon to img isi jagah lag sakta hai. */
  const lowers = allProducts().map(p=>p.name.toLowerCase());
  const famous = FAMOUS_BRANDS.map(([name,re,color,fg])=>{
    let c=0; for(const t of lowers){ if(re.test(t)) c++; }
    return { name, count:c, color, fg };
  }).filter(b=>b.count>=3).sort((a,b)=>b.count-a.count);
  const counts = {};
  allProducts().forEach(p=>{ const s=String(p.store||"").trim(); if(s) counts[s]=(counts[s]||0)+1; });
  const seenNames = new Set(famous.map(b=>b.name.toLowerCase()));
  const rest = Object.keys(counts).sort((a,b)=> counts[b]-counts[a] || a.localeCompare(b))
    .filter(n=>!seenNames.has(n.toLowerCase()))
    .map(n=>({ name:n, count:counts[n] }));
  const brands = famous.concat(rest).slice(0,16);
  if(!brands.length) return "";
  return `<section class="sec"><div class="sec-head"><h2>Best Sellers — Brands</h2><span class="sub">famous brands pehle · sab ek line mein</span></div>
    <div class="brands-strip">${brands.map(b=>{
      const mono = b.name.replace(/[^A-Za-z0-9 ]/g,"").trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase() || "•";
      return `<button class="brand-chip" onclick="goBrandSearch('${esc(b.name).replace(/'/g,"\\'")}')" title="${esc(b.name)}"><span class="brand-mono" style="background:${b.color||"var(--primary-d)"};color:${b.fg||"#FFFFFF"}">${esc(mono)}</span><span class="brand-name">${esc(b.name)}<small>${b.count.toLocaleString()} products</small></span></button>`;
    }).join("")}</div></section>`;
}
function showDeals(){ filters.discount = true; if(location.hash.replace("#","").split(":")[0]!=="products"){ location.hash = "products"; } else { render(); } }
function sale1212HTML(){
  return `<section class="sale1212">
    <div class="sale1212-copy">
      <span class="sale1212-eyebrow">🔥 Limited Time · 12.12 MEGA SALE</span>
      <h2>12.12 Sale — Up to <b>50% OFF</b></h2>
      <p>Electronics, fashion, beauty aur home essentials par bari bachat. Har order par delivery sirf ${fmt(settings.deliveryFee)} — COD bhi available hai.</p>
      <div class="sale1212-chips"><span>50% OFF</span><span>45% OFF</span><span>40% OFF</span><span>30% OFF</span><span>25% OFF</span></div>
      <button class="btn btn-gold" onclick="showDeals()">🛍️ Shop the Sale</button>
    </div>
  </section>`;
}
function discBannersHTML(){
  const banners = [
    { pct:50, title:"Electronics Mega Sale", sub:"Earbuds · Gadgets · Chargers", slug:"electronics-appliances" },
    { pct:40, title:"Fashion Sale", sub:"Dresses · Shoes · Bags", slug:"fashion-apparel" },
    { pct:30, title:"Home Makeover Sale", sub:"Decor · Kitchen · Living", slug:"home-living" },
    { pct:15, title:"Beauty Treats", sub:"Skincare · Makeup · Care", slug:"health-beauty" },
  ];
  const cards = banners.map(b=>{
    const rep = allProducts().find(p=>p.cat===b.slug && p.img && !isVideoUrl(p.img));
    return `<a class="disc-banner" href="#category:${b.slug}">
      ${rep?`<img src="${esc(rep.img)}" alt="" loading="lazy" decoding="async">`:""}
      <span class="disc-shade"></span>
      <span class="disc-copy"><span class="disc-pct">${b.pct}%<small>OFF</small></span><span class="disc-title">${esc(b.title)}</span><span class="disc-sub">${esc(b.sub)}</span><span class="disc-shop">Shop Now →</span></span>
    </a>`;
  }).join("");
  return `<div class="disc-banners">${cards}</div>`;
}
function wideSaleBannerHTML(){
  return `<section class="wide-banner">
    <div>
      <span class="wide-eyebrow">🎉 New Year Gift Sale</span>
      <h2>New Year par gifts — Up to <b>45% OFF</b></h2>
      <p>Apni family aur doston ke liye gift order karein — beauty, fashion, home aur gadgets sab par sale. Delivery ${fmt(settings.deliveryFee)} flat, poore Pakistan mein.</p>
      <button class="btn btn-gold" onclick="showDeals()">🎁 Gift Sale Dekhein</button>
    </div>
  </section>`;
}
function productRailHTML(title, items, moreHash){
  if(!items.length) return "";
  return `<section class="sec"><div class="sec-head"><h2>${title}</h2><a href="${moreHash}">Show more →</a></div>
    <div class="cat-rail">${items.map((p,idx)=>card(p,{eager:idx<3})).join("")}<a class="cat-more" href="${moreHash}">Show more</a></div></section>`;
}
function bagsRailHTML(){
  const items = shuffleCopy(allProducts().filter(p=>p.stock>0 && BAG_RE.test(p.name))).slice(0,12);
  return productRailHTML("👜 Bags Collection", items, "#search:bag");
}
function shoesRailHTML(){
  const items = shuffleCopy(allProducts().filter(p=>p.stock>0 && SHOE_RE.test(p.name))).slice(0,12);
  return productRailHTML("👟 Shoes & Footwear", items, "#search:shoes");
}
function hotDealsHTML(){
  const items = allProducts().filter(p=>p.stock>0 && discountPct(p)>0)
    .sort((a,b)=> discountPct(b)-discountPct(a) || a.name.localeCompare(b.name)).slice(0,12);
  if(!items.length) return "";
  return `<section class="sec"><div class="sec-head"><h2>🏆 Hot Deals — Selling Brands</h2><a href="#products" onclick="showDeals();return false;">Show more →</a></div>
    <div class="cat-rail">${items.map((p,idx)=>card(p,{eager:idx<3})).join("")}<a class="cat-more" href="#products" onclick="showDeals();return false;">Show more</a></div></section>`;
}
function homeRedesignHTML(){
  return heroSliderHTML()
    + popularCatsHTML()
    + sale1212HTML()
    + brandsStripHTML()
    + discBannersHTML()
    + bagsRailHTML()
    + shoesRailHTML()
    + wideSaleBannerHTML()
    + hotDealsHTML();
}

function smoothMedia(){
  const vids=document.querySelectorAll("video.pimage");
  if(!vids.length || typeof IntersectionObserver==="undefined") return;
  if(smoothMedia._io){ try{ smoothMedia._io.disconnect(); }catch(e){} }
  smoothMedia._io=new IntersectionObserver(function(ents){
    ents.forEach(function(e){
      const v=e.target;
      if(e.isIntersecting){ if(v.paused) v.play().catch(function(){}); }
      else { try{ v.pause(); }catch(x){} }
    });
  },{rootMargin:"120px",threshold:0.15});
  vids.forEach(function(v){ smoothMedia._io.observe(v); });
}
function attachFeedObserver(){
  const sen=$id("feed-sentinel"); if(!sen || typeof IntersectionObserver==="undefined") return;
  if(productsPage._io){ try{ productsPage._io.disconnect(); }catch(e){} }
  productsPage._io=new IntersectionObserver(function(ents){
    if(ents.some(e=>e.isIntersecting)) loadMoreFeed();
  },{rootMargin:"700px"});
  productsPage._io.observe(sen);
}
/* ---------- ENDLESS FEED (owner: "keep scrolling sys available — never end") ----------
   The filtered pool is remembered in productsPage._pool. When the shopper reaches
   the last card, the pool is shuffled and appended again — so the feed literally
   never ends. To keep that safe on low-power phones the DOM is windowed: only the
   newest FEED_MAX_DOM cards stay mounted, and the scroll offset is compensated by
   exactly the height that was removed, so the page never jumps. */
const FEED_MAX_DOM = 360;      // cards kept in the DOM
const FEED_TRIM_BATCH = 120;   // trim two steps at a time (fewer reflows)
function trimFeedDOM(grid){
  if(!grid || !grid.children || !grid.children.length) return;
  if(grid.children.length <= FEED_MAX_DOM) return;
  const before = grid.scrollHeight;
  const remove = Math.min(grid.children.length - (FEED_MAX_DOM - FEED_TRIM_BATCH), FEED_TRIM_BATCH);
  for(let i=0;i<remove;i++){ if(grid.firstChild) grid.removeChild(grid.firstChild); else break; }
  const after = grid.scrollHeight;
  const delta = before - after;
  if(delta > 0 && typeof window !== "undefined" && window.scrollBy){
    try{ window.scrollBy(0, delta); }catch(e){}
  }
}
function loadMoreFeed(){
  const grid=$id("feed-grid"); if(!grid) return;
  const pool=productsPage._pool||productsPage._list||[];
  if(!pool.length) return;
  let list=productsPage._list||[];
  let shown=productsPage._shown||FEED_STEP;
  if(shown>=list.length){
    // loop: same products, freshly shuffled, appended again — endless by design
    productsPage._loops=(productsPage._loops||0)+1;
    list=list.concat(shuffleCopy(pool));
    productsPage._list=list;
    const bar=$id("endlessBar");
    if(bar) bar.innerHTML='<span class="dot"></span> Loop '+(productsPage._loops+1)+' — feed chalti rahegi, khatam nahi hoti 🍋';
  }
  const next=Math.min(list.length, shown+FEED_STEP);
  const extra=list.slice(shown,next);
  productsPage._shown=next;
  productsPage._appending=true;
  // Append-only: keep the shopper's scroll position exactly (never jump to top).
  const sy=(typeof window!=="undefined")?window.scrollY:0;
  extra.forEach(p=>{ grid.insertAdjacentHTML("beforeend", card(p)); });
  if(typeof window!=="undefined" && window.scrollTo) window.scrollTo(0, sy);
  trimFeedDOM(grid);
  if(typeof requestAnimationFrame!=="undefined") requestAnimationFrame(function(){ productsPage._appending=false; });
  else productsPage._appending=false;
  const btn=$id("feed-more");
  if(btn) btn.textContent="Load more";
  try{ smoothMedia(); }catch(e){}   // wire any freshly-appended <video> previews
}
function productsPage(q, catSlug, section){
  let list=[...allProducts()];
  const search = (q||"").trim();
  const toks = tokenize(search);
  const ident = [search, catSlug||"", section||"", activeTag, filters.cat, filters.sort, filters.inStock, filters.discount, filters.quality, filters.priceMax].join("|");
  const resetFeed = productsPage._ident!==ident;
  if(resetFeed){ productsPage._ident=ident; productsPage._shown=FEED_STEP; }
  // relevance-ranked search (typo + spacing tolerant) instead of a plain substring filter
  let searched = [];
  if(toks.length){ searched = searchProducts(search); list = searched; }
  if(catSlug) list=list.filter(p=>p.cat===catSlug);
  const tg = search? null : activeTag;
  if(tg) list=list.filter(p=>productTags(p).includes(tg));
  if(section){ if(section==="trending")list=list.filter(p=>p.t); if(section==="gadget")list=list.filter(p=>p.g); if(section==="crazy")list=list.filter(p=>p.c); if(section==="must")list=list.filter(p=>p.m); }
  if(filters.cat!=="all") list=list.filter(p=>p.cat===filters.cat);
  if(filters.priceMax<Infinity) list=list.filter(p=>p.price<=filters.priceMax);
  if(filters.inStock) list=list.filter(p=>p.stock>0);
  if(filters.discount) list=list.filter(p=>discountPct(p)>0 || (p.cost>0 && p.price>0 && p.price < Math.round(p.cost*2.6)));
  if(filters.quality) list=list.filter(p=>avgRating(p.id)>=4);
  switch(filters.sort){
    case "az": list.sort((a,b)=>a.name.localeCompare(b.name)); break;
    case "za": list.sort((a,b)=>b.name.localeCompare(a.name)); break;
    case "lo": list.sort((a,b)=>a.price-b.price); break;
    case "hi": list.sort((a,b)=>b.price-a.price); break;
    case "quality": list.sort((a,b)=>avgRating(b.id)-avgRating(a.id)); break;
    default:
      if(!search && resetFeed) list=shuffleCopy(list);
  }
  const total=list.length;
  productsPage._shown=Math.max(FEED_STEP, productsPage._shown||FEED_STEP);
  const slice=list.slice(0, productsPage._shown);
  productsPage._list=list;
  productsPage._pool=list;      // the pool the endless loop re-shuffles from
  if(resetFeed) productsPage._loops=0;
  let related=[], relatedBlock="", suggestBlock="";
  if(search){
    related = relatedToSearch(search, list, 24).filter(p=>p.stock>0 || total===0);
    if(related.length){
      relatedBlock = `<div class="sec-head" style="margin-top:26px"><h2>Related to “${esc(search)}”</h2>
        <span class="sub">${related.length} products from the same categories</span></div>
        <div class="pgrid">${related.map(card).join("")}</div>`;
    }
    const rec=recommendProducts(12);
    const trend=shuffleCopy(allProducts().filter(p=>p.t&&p.stock>0)).slice(0,12);
    const crazy=shuffleCopy(allProducts().filter(p=>p.c&&p.stock>0)).slice(0,12);
    const extraTags=shuffledTagOrder().filter(id=>id!=="na").slice(0,4);
    suggestBlock = `${rec.length?`<div class="sec-head" style="margin-top:22px"><h2>Recommended products</h2></div><div class="pgrid">${rec.map(card).join("")}</div>`:""}
      ${trend.length?`<div class="sec-head" style="margin-top:22px"><h2>Trending products</h2></div><div class="pgrid">${trend.map(card).join("")}</div>`:""}
      ${crazy.length?`<div class="sec-head" style="margin-top:22px"><h2>Crazy products</h2></div><div class="pgrid">${crazy.map(card).join("")}</div>`:""}
      <div class="toolbar" style="margin-top:18px">${extraTags.map(id=>{const t=getTag(id);return t?`<button class="chip" onclick="setTag('${t.id}')">${t.label}</button>`:"";}).join("")}</div>`;
  }
  const isHome=!search && !catSlug && !section && !activeTag && filters.cat==="all";
  const activeCat = catSlug? getCat(catSlug): null;
  const tag = search? null : getTag(activeTag);
  const pageTitle = search? ("Results for &ldquo;"+esc(search)+"&rdquo;") : (tag? tag.label : (activeCat? activeCat.name : (section? sectionLabel(section):"All Products")));
  const moreLeft = total > slice.length;
  return `
  <div class="wrap">
    ${isHome ? homeRedesignHTML() : (!search ? `
    <section class="hero${BRAND.hero ? " hero-split" : ""}" style="margin-bottom:18px">
      <div class="hero-copy">
      <span class="hero-eyebrow"><i class="pip"></i>${esc(BRAND.eyebrow)}</span>
      <h1>${esc(settings.storeName)}</h1>
      <p class="banner-line">${esc(settings.banner)}</p>
      <p class="hero-meta">${allProducts().length.toLocaleString()} products · delivery ${fmt(settings.deliveryFee)}</p>
      <div class="hero-pills">
        <span>🚚 ${esc(settings.deliveryNote)}</span>
        <span>↩️ 48-hour easy returns</span>
        <span>💬 WhatsApp support</span>
        <span>👛 ${esc(WALLET_NAME)} · EasyPaisa · JazzCash</span>
      </div>
      <div class="hero-cta">
        <a class="btn btn-gold" href="#products">🛍️ Shop all products</a>
        <a class="btn btn-ghost" href="#categories">🗂️ Browse categories</a>
      </div>
      </div>
      ${BRAND.hero ? `<figure class="hero-photo" aria-hidden="true"><img src="${BRAND.hero}" alt="" loading="eager" decoding="async"></figure>` : ""}
    </section>` : "")}
    <div class="sec-head"><h2>${pageTitle}</h2>
      ${search? "" : `<span class="sub">${total.toLocaleString()} products</span>`}</div>
    ${search? "" : tagChipBar(activeTag)}
    ${search? `<div class="toolbar" style="margin-bottom:14px"><span style="font-size:12px;font-weight:700;color:var(--muted)">Related searches:</span>${relatedSearchTerms(search).map(r=>`<button class="chip" onclick="location.hash='search:'+encodeURIComponent('${esc(r).replace(/'/g,"\\'")}')">${esc(r)}</button>`).join("")}</div>`:""}
    <div>
      <div class="toolbar" style="margin-bottom:14px;flex-wrap:wrap;gap:8px">
        <button class="chip ${(filters.inStock||filters.discount||filters.quality||filters.priceMax<Infinity)?"active":""}" onclick="toggleDrawer('f')">Filter${(filters.inStock||filters.discount||filters.quality||filters.priceMax<Infinity)?" \u00b7 on":""}</button>
        <button class="chip ${filters.cat!=="all"?"active":""}" onclick="toggleDrawer('c')">Categories${filters.cat!=="all"?" \u00b7 "+esc((CATEGORIES.find(x=>x.id===filters.cat)||{}).name||""):""}</button>
        <select class="select" style="max-width:210px" onchange="setFilter('sort',this.value)">
          <option value="" ${!filters.sort?"selected":""}>${search?"Sort: Best match":"Sort: Featured"}</option>
          <option value="lo" ${filters.sort==="lo"?"selected":""}>Price: Low to High</option>
          <option value="hi" ${filters.sort==="hi"?"selected":""}>Price: High to Low</option>
          <option value="quality" ${filters.sort==="quality"?"selected":""}>Top Rated</option>
          <option value="az" ${filters.sort==="az"?"selected":""}>Name: A to Z</option>
          <option value="za" ${filters.sort==="za"?"selected":""}>Name: Z to A</option>
        </select>
        <button class="chip" onclick="setFilter('cat','all');setFilter('inStock',false);setFilter('discount',false);setFilter('sort','');setFilter('quality',false);setFilter('priceMax',Infinity)">Reset</button>

      </div>
      ${uiDrawer==="f"?`<div class="panel" style="margin-bottom:14px">
        <h3>Filters</h3>
        <label style="display:block;padding:6px 0;cursor:pointer"><input type="checkbox" ${filters.inStock?"checked":""} onchange="setFilter('inStock',this.checked)"> In stock only</label>
        <label style="display:block;padding:6px 0;cursor:pointer"><input type="checkbox" ${filters.discount?"checked":""} onchange="setFilter('discount',this.checked)"> On sale (discounted) only</label>
        <label style="display:block;padding:6px 0;cursor:pointer"><input type="checkbox" ${filters.quality?"checked":""} onchange="setFilter('quality',this.checked)"> Top rated (4 stars and above)</label>
        <div style="margin-top:10px"><label class="label" style="font-size:13px">Max price: <b id="pmv">${filters.priceMax===Infinity?"Any":fmt(filters.priceMax)}</b></label>
        <input type="range" min="100" max="${Math.max(5000, Math.ceil(Math.max(...PRODUCTS.map(p=>p.price))))}" value="${filters.priceMax===Infinity?Math.max(5000,Math.ceil(Math.max(...PRODUCTS.map(p=>p.price)))):filters.priceMax}" style="width:100%" onchange="setFilter('priceMax',Number(this.value))"></div>
      </div>`:""}
      ${uiDrawer==="c"?`<div class="panel" style="margin-bottom:14px;display:flex;flex-wrap:wrap;gap:8px">
        <button class="chip ${filters.cat==="all"?"active":""}" onclick="setFilter('cat','all')">All (${allProducts().length.toLocaleString()})</button>
        ${CATEGORIES.map(c=>`<button class="chip ${filters.cat===c.id?"active":""}" onclick="setFilter('cat','${c.id}')">${esc(c.name)} (${c.count})</button>`).join("")}
      </div>`:""}
      <div>
        ${isHome? `<div class="sec-head" style="margin-top:10px"><h2>Shop all products</h2><span class="sub">${total.toLocaleString()} products · scroll karte jao, feed khatam nahi hoti</span></div>` : ""}<div class="pgrid" id="feed-grid">${slice.map((p,idx)=>card(p,{eager:idx<8})).join("")|| (search? "<div class='empty'><div class='e'>🔍</div><p>“"+esc(search)+"” ke liye koi product nahi mila — neeche related products dekhein.</p></div>" : "<div class='empty'><div class='e'>🔍</div><p>No products match your filters.</p></div>")}</div>
        <div id="feed-sentinel" class="feed-sentinel"></div>
        <div style="text-align:center;margin:14px 0"><button class="btn btn-outline" id="feed-more" onclick="loadMoreFeed()">Load more products</button></div>
        ${endlessBarHTML()}
        ${relatedBlock}
        ${suggestBlock||""}
      </div>
    </div>
  </div>`;
}
function sectionLabel(s){ return {trending:"Trending Now",gadget:"Gadgets & Tech",crazy:"Crazy Finds",must:"Must Try"}[s]||s; }
function setFilter(k,v){
  filters[k]=v;
  if(k==="cat"&&v!=="all"){ location.hash="category:"+v; }
  else if(k==="cat"&&v==="all"){ location.hash="products"; }
  else { render(); }
}

/* ---------- product detail ---------- */
let qtySel=1, galIdx=0, selVar=-1, activeProductId="", variantChoice={};
// gallery image for a product (primary + additional) — safely pick one
function galFor(p, i){
  if(!p) return "";
  const idx=typeof i==="number"? i : (galIdx||0);
  if(idx===0) return p.img||"";
  const g=(p.gal||[]);
  return g[idx-1]||p.img||"";
}
function setGal(i){ galIdx=i; render(); }
function galCount(p){ return 1 + (p.gal?p.gal.length:0); }
function selVariant(p){ return (p.vars && p.vars.length && selVar>=0) ? p.vars[selVar] : null; }
function variantParts(label){ return String(label||"").split(/\s*[,/]\s*/).map(x=>x.trim()).filter(Boolean); }
const COLOR_VALUE_RE=/(black|white|grey|gray|red|blue|green|pink|purple|yellow|orange|brown|beige|skin|silver|gold|navy|maroon|ivory|rose|multi|random|colour|color)/i;
const SIZE_VALUE_RE=/^(xxs|xs|s|m|l|xl|xxl|xxxl|small|medium|large|extra\s+large|\d+(?:\.\d+)?\s?(?:ml|l|cm|mm|inch|in|g|kg|pcs|pieces|watt|v)?|\d{2})$/i;
function inferredVariantType(value,index){
  const v=String(value||"").trim();
  if(COLOR_VALUE_RE.test(v)) return "Colour";
  if(SIZE_VALUE_RE.test(v)) return "Size";
  if(/\b(?:pack|pcs?|pieces?|set|shade|watt|volt|ml|liter|litre|kg|gram)\b/i.test(v)) return "Quantity / Option";
  return "Option "+(index+1);
}
// Convert the feed's labels ("Medium, Black") into separate Size/Colour pickers.
// A one-dimensional feed still renders as one clean option group.
function variantGroups(p){
  const vs=p&&p.vars||[]; if(!vs.length) return [];
  const rows=vs.map((v,index)=>({v,index,parts:variantParts(v.la||v.label||"")}));
  const max=Math.max(...rows.map(r=>r.parts.length),1); const groups=[];
  for(let gi=0;gi<max;gi++){
    const values=[...new Set(rows.map(r=>r.parts[gi]).filter(Boolean))];
    if(!values.length) continue;
    const label=inferredVariantType(values[0],gi);
    groups.push({name:label,values, index:gi});
  }
  // If different positions were both inferred as the same generic option, make them distinct.
  groups.forEach((g,i)=>{ if(g.name==="Option 1"||g.name==="Option 2") g.name="Option "+(i+1); });
  return groups;
}
function varLabel(p){ return variantGroups(p).map(g=>g.name).join(" & ") || "Select option"; }
function selectedVariantLabel(p){ const v=selVariant(p); return v?(v.la||v.label||""):""; }
function setVar(i){ selVar=i; const p=prod(activeProductId); if(p){ variantChoice={}; const parts=variantParts(p.vars[i]&&p.vars[i].la); variantGroups(p).forEach((g,n)=>{variantChoice[n]=parts[g.index]||"";}); } render(); }
function setVariantPart(groupIndex,value){
  const p=prod(activeProductId); if(!p) return;
  variantChoice[groupIndex]=value;
  const gs=variantGroups(p);
  const match=p.vars.findIndex(v=>{ const ps=variantParts(v.la||v.label); return gs.every((g,i)=>!variantChoice[i] || ps[g.index]===variantChoice[i]); });
  selVar=match;
  render();
}
function variantSelectionMarkup(p){
  const gs=variantGroups(p); if(!gs.length) return "";
  if(gs.length===1){
    const g=gs[0];
    return `<div style="display:flex;flex-wrap:wrap;gap:8px">${p.vars.map((v,i)=>`<button class="chip ${selVar===i?"active":""}" onclick="setVar(${i})">${esc(v.la||v.label)}${salePrice(p,v.pr||v.price||p.price)!==Number(v.pr||v.price||p.price)?` <span class="muted" style="font-size:11px">${fmt(salePrice(p,v.pr||v.price||p.price))}</span>`:""}</button>`).join("")}</div>`;
  }
  return gs.map((g,gi)=>`<div class="field" style="margin:0;min-width:150px;flex:1"><label class="label" style="font-size:12px">${esc(g.name)}</label><select class="select" onchange="setVariantPart(${gi},this.value)"><option value="">Select ${esc(g.name)}</option>${g.values.map(v=>`<option value="${esc(v)}" ${variantChoice[gi]===v?"selected":""}>${esc(v)}</option>`).join("")}</select></div>`).join("");
}
function needsVar(p){ return !!(p && p.vars && p.vars.length && selVar<0); }
function addCartChecked(id){ const p=prod(id); if(needsVar(p)){ toast("Pehle "+varLabel(p).toLowerCase()+" select karein"); return; }
  addCart(id, qtySel, selectedVariantLabel(p)); }
function buyNowChecked(id){ const p=prod(id); if(needsVar(p)){ toast("Pehle "+varLabel(p).toLowerCase()+" select karein"); return; }
  buyNow(id); }
function variantPrice(p){ const v=selVariant(p); return salePrice(p,v && v.pr>0 ? v.pr : p.price); }
function productSpecs(p){
  const text=cleanName((p&&p.name||"")+" "+(p&&p.desc||"")); const out=Array.isArray(p&&p.specs)?p.specs.map(x=>({label:x.label||"Specification",value:String(x.value||"")})).filter(x=>x.value):[]; const add=(label,value)=>{if(value&&!out.some(x=>x.label===label&&x.value.toLowerCase()===value.toLowerCase()))out.push({label,value});};
  const volumes=[...text.matchAll(/\b(\d+(?:\.\d+)?)\s*(ml|l|litre|liter|oz)\b/ig)];
  if(volumes.length) add("Capacity / volume",volumes.map(m=>m[1]+" "+m[2]).join(", "));
  const packs=[...text.matchAll(/\b(?:pack|set|box)\s*(?:of)?\s*(\d+)\s*(?:pcs?|pieces?|units?)?\b/ig)];
  if(packs.length) add("Pack quantity",packs.map(m=>m[1]+" pcs").join(", "));
  const pieces=[...text.matchAll(/\b(\d+)\s*(?:pcs?|pieces?|units?)\b/ig)];
  if(pieces.length&&!out.some(x=>x.label==="Pack quantity")) add("Quantity",pieces.map(m=>m[1]+" pcs").join(", "));
  const weights=[...text.matchAll(/\b(\d+(?:\.\d+)?)\s*(g|kg|gram|grams)\b/ig)];
  if(weights.length) add("Weight",weights.map(m=>m[1]+" "+m[2]).join(", "));
  const dims=[...text.matchAll(/\b(\d+(?:\.\d+)?)\s*(cm|mm|inch|in)\b/ig)];
  if(dims.length) add("Size / dimensions",dims.slice(0,3).map(m=>m[1]+" "+m[2]).join(", "));
  return out.slice(0,6);
}
function product(idOrSlug){
  const p=resolveProduct(idOrSlug); if(!p) return "<div class='wrap'><div class='empty'>Product not found</div></div>";
  const id=p.id;
  if(activeProductId!==id){ qtySel=1; galIdx=0; selVar=-1; variantChoice={}; activeProductId=id; }
  const r=avgRating(p.id); const revs=reviewsFor(p.id);
  const currentPrice=variantPrice(p);
  const orig=(p.cost>0 && p.cost<p.price)?Math.round(p.cost*2.6):p.price;
  const d=orig>currentPrice?Math.round((1-currentPrice/orig)*100):0;
  const rel=allProducts().filter(x=>x.cat===p.cat && x.id!==id).slice(0,10);
  if(!recently.includes(p.id)){ recently.unshift(p.id); recently=recently.slice(0,10); saveAll(); }
  return `
  <div class="wrap">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">
      <button class="btn btn-outline" style="padding:9px 16px" onclick="goBack()">← Back</button>
      <span class="muted" style="font-size:13px"><a href="#products">Shop</a> › <a href="#category:${p.cat}">${esc(p.catLabel)}</a> › <b>${esc(p.name).slice(0,38)}${p.name.length>38?"…":""}</b></span>
    </div>
    <div class="two" style="grid-template-columns:1fr 1fr">
      <div>
        <div class="pimg" style="height:400px;border-radius:22px;font-size:120px">${mediaHTML(Object.assign({},p,{img:galFor(p,galIdx)}),{mode: isVideoUrl(galFor(p,galIdx))?"detail":"img", lazy:false, style:"font-size:120px"})}</div>
        ${galCount(p)>1?`<div style="display:flex;gap:8px;margin-top:10px;overflow-x:auto;padding:2px">${Array.from({length:galCount(p)},(_,i)=>`<button class="gal-thumb ${galIdx===i?"on":""}" onclick="setGal(${i})" title="Image ${i+1}">${mediaHTML(Object.assign({},p,{img:galFor(p,i)}),{cls:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"})}</button>`).join("")}</div>`:""}
      </div>
      <div class="panel">
        <span class="pcat">${esc(p.catLabel)} ${d?`<span class="pill bad" style="margin-left:6px">-${d}%</span>`:""}</span>
        <h1 style="margin:6px 0;font-size:26px">${esc(p.name)}</h1>
        <div class="stars" style="font-size:17px">${stars(r)} <span style="font-size:13px;color:var(--muted)">${r.toFixed(1)} · ${revs.length} review(s)</span></div>
        <div style="margin:4px 0;font-size:12px;color:var(--ink2)">🔥 ${socialProof(p).bought} logon ne yeh khareeda · 🛒 ${socialProof(p).inCart} abhi cart mein</div>
        <div class="pprice" style="font-size:30px">${fmt(currentPrice)} ${currentPrice<p.price?`<span class="old">${fmt(p.price)}</span>`:orig>currentPrice?`<span class="old">${fmt(orig)}</span>`:""}</div>
        <div style="font-size:13px;margin:8px 0;color:var(--muted)">${stockLabel(p)}${stockLabel(p)?" · ":""}${esc(settings.deliveryNote)}</div>
        <p style="color:var(--ink2)">${esc(p.desc)||"Premium quality product with nationwide delivery."}</p>
        ${p.vars && p.vars.length?`<div style="margin:16px 0 4px">
          <label class="label" style="font-size:13px;display:block;margin-bottom:8px">${varLabel(p)} <span style="color:var(--err)">*</span>${selVar<0?`<span class="muted" style="font-weight:600;font-size:12px"> — please select</span>`:""}</label>
          <div style="display:flex;flex-wrap:wrap;gap:10px">${variantSelectionMarkup(p)}</div>
        </div>`:""}
        <div style="margin:14px 0;display:flex;align-items:center;gap:12px">
          <span class="label" style="font-size:13px;margin:0">Quantity</span>
          <div class="quantity-control" aria-label="Quantity"><button class="qty-btn minus" aria-label="Decrease quantity" onclick="incQty(-1)">−</button><span class="qty-value">${qtySel}</span><button class="qty-btn plus" aria-label="Increase quantity" onclick="incQty(1)">+</button></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-primary" style="flex:1" onclick="addCartChecked('${p.id}')">🛒 Add to Cart</button>
          <button class="btn btn-emerald" style="flex:1" onclick="buyNowChecked('${p.id}')">⚡ Buy Now</button>
        </div>
      </div>
    </div>
    <div class="two" style="margin-top:20px">
      <div class="panel"><h3>Product Details</h3>
        ${productSpecs(p).length?`<div class="spec-grid">${productSpecs(p).map(x=>`<div><span>${esc(x.label)}</span><b>${esc(x.value)}</b></div>`).join("")}</div>`:""}
        <table><tr><th class="muted">Category</th><td>${esc(p.catLabel)}</td></tr><tr><th class="muted">Sold by</th><td>${esc(settings.storeName)}</td></tr><tr><th class="muted">Condition</th><td>Brand New, Sealed</td></tr><tr><th class="muted">Delivery</th><td>${esc(settings.deliveryNote)}</td></tr><tr><th class="muted">Returns</th><td class="muted">Easy returns within 48 hours</td></tr><tr><th class="muted">Payment</th><td>MK Wallet · EasyPaisa · JazzCash</td></tr></table>
      </div>
      <div class="panel"><h3>⭐ Customer Reviews (${allReviewsFor(p).length})</h3>
        ${allReviewsFor(p).slice(0,10).map(x=>`<div class="row" style="border-bottom:0"><div style="flex:1"><b>${esc(x.name)}</b> <span class="stars">${stars(x.rating)}</span> <span class="muted" style="font-size:11px">${x.date}</span><br><span style="color:var(--ink2);font-size:13px">${esc(x.text)}</span></div></div>`).join("")}
        <div class="divider"></div>
        <div class="field"><label class="label">Leave a Review</label><select class="select" id="rev_rating">${[5,4,3,2,1].map(n=>`<option value="${n}">${n} star(s)</option>`).join("")}</select></div>
        <div class="field"><textarea class="textarea" id="rev_text" placeholder="Share your experience..."></textarea></div>
        <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="submitReview('${p.id}')">Submit Review</button>
        <p class="muted" style="font-size:11px;margin-top:8px">Sign in to leave your own review.</p>
      </div>
    </div>
    ${rel.length?`<div class="sec"><div class="sec-head"><h2>Related Products</h2></div><div class="pgrid">${rel.map(card).join("")}</div></div>`:""}
  </div>`;
}
function incQty(d){ qtySel=Math.max(1,qtySel+d); render(); }
function submitReview(pid){
  if(!user){ toast("Login to leave a review"); return; }
  const text=$id("rev_text").value.trim();
  if(!text){ toast("Write a review first"); return; }
  // store user review in a persistent map + push to Supabase
  const rv={name:user.fullName, rating:Number($id("rev_rating").value), date:new Date().toISOString().slice(0,10), text};
  const ur=store.get("nukto.userReviews",{});
  (ur[pid]=ur[pid]||[]).push(rv);
  store.set("nukto.userReviews",ur);
  try{ pushReview(pid, rv); }catch(e){}
  render(); toast("Review submitted ⭐");
}
function addCart(id,qty,v){
  qty=qty||1; v=v||""; const p=prod(id);
  if(!p) return;
  if(p.stock===0){ toast("This item is out of stock ❌"); return; }
  const vv=(p.vars||[]).find(x=>x.la===v);
  const unitPrice= (vv && vv.pr>0) ? vv.pr : p.price;
  let line=cart.find(i=>i.id===id && i.v===v);
  const nq=Math.min((line?line.qty:0)+qty, p.stock);
  if(line) line.qty=nq; else cart.push({id, qty:nq, v, price:unitPrice});
  analytics.addCarts=(analytics.addCarts||0)+1; analytics.addToCart[id]=(analytics.addToCart[id]||0)+1; _saveAnalytics();
  saveAll(); renderHeader(); toast("✅ added to cart — "+esc(p.name).slice(0,40)); cartPopup();
}
function buyNow(id){ const p=prod(id); const v=(p&&p.vars&&selVar>=0)?p.vars[selVar].la:""; addCart(id, qtySel, v); location.hash="checkout"; }
function setQty(id,d,v){ try{v=decodeURIComponent(v||"");}catch(e){v=v||"";} const item=cart.find(i=>i.id===id && i.v===v); if(!item)return; item.qty+=d; if(item.qty<=0){cart=cart.filter(i=>!(i.id===id && i.v===v));} else item.qty=Math.min(item.qty,prod(id).stock); saveAll(); render(); cartPopup(); }
function removeItem(id,v){ try{v=decodeURIComponent(v||"");}catch(e){v=v||"";} cart=cart.filter(i=>!(i.id===id && i.v===v)); saveAll(); render(); toast("Removed from cart"); }
function toggleFav(id){ if(wishlist.includes(id)) wishlist=wishlist.filter(x=>x!==id); else { if(!user){toast("Login to save to wishlist 🔒");return;} wishlist.push(id);} saveAll(); render(); }

/* ---------- cart ---------- */
function cartView(){
  if(!cartLines().length) return `<div class="wrap"><div class="empty"><div class="e">🛒</div><h2>Your cart is empty</h2><p class="muted">Looks like you haven't added anything yet.</p><a href="#products" class="btn btn-emerald" style="margin-top:10px">Continue Shopping</a></div></div>`;
  const sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee();
  return `
  <div class="wrap">
    <h1 style="font-size:28px;letter-spacing:-.5px">Your Cart (${cartCount()})</h1>
    <div class="two" style="margin-top:16px;grid-template-columns:2fr 1fr">
      <div class="panel">
        ${cartLines().map(i=>{const p=prod(i.id);return `
        <div class="row">
          <div class="th-img" style="width:64px;height:64px"><span>${p.emoji}</span>${p.img?mediaHTML(p,{cls:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"}):""}</div>
          <div style="flex:1"><b class="line-clamp2">${esc(p.name)}${i.v?` <span class="muted" style="font-weight:600">· ${esc(i.v)}</span>`:""}</b><div class="muted">${fmt(cartUnit(i))} × ${i.qty}</div></div>
          <div class="quantity-control" aria-label="Cart quantity"><button class="qty-btn minus" aria-label="Decrease quantity" onclick="setQty('${p.id}',-1,'${encodeURIComponent(i.v||"")}')">−</button><span class="qty-value">${i.qty}</span><button class="qty-btn plus" aria-label="Increase quantity" onclick="setQty('${p.id}',1,'${encodeURIComponent(i.v||"")}')">+</button></div>
          <b style="min-width:80px;text-align:right">${fmt(cartUnit(i)*i.qty)}</b>
          <button class="icon-btn" onclick="removeItem('${p.id}','${encodeURIComponent(i.v||"")}')" style="border:0">🗑️</button>
        </div>`;}).join("")}
      </div>
      <div class="panel">
        <h3>Order Summary</h3>
        <div class="summary-line"><span>Subtotal</span><b>${fmt(sub)}</b></div>
        ${disc?`<div class="summary-line" style="color:var(--emerald-d)"><span>Discount (${promo.code})</span><b>−${fmt(disc)}</b></div>`:""}
        <div class="summary-line"><span>Delivery</span><b style="color:var(--emerald-d)">${del===0?"FREE 🎉":fmt(del)}</b></div>
        ${chargesBoxHTML("cart")}
        <div class="summary-line total"><span>Total</span><span>${fmt2(round2(sub-disc+del+checkoutTaxTotal()))}</span></div>
        <div class="field" style="margin-top:12px"><label class="label">Discount / Coupon Code</label><div class="form-row"><input class="input" id="cart_promo" placeholder="" autocomplete="off" spellcheck="false" style="flex:1;margin:0;text-transform:uppercase"><button class="btn btn-gold" style="margin:0" onclick="applyCoupon($id('cart_promo').value)">Apply</button></div></div>
        <a href="#checkout" class="btn btn-emerald" style="width:100%;justify-content:center;margin-top:14px">Proceed to Checkout →</a>
        <a href="#products" class="btn btn-outline" style="width:100%;justify-content:center;margin-top:8px">Continue Shopping</a>
      </div>
    </div>
  </div>`;
}

/* ---------- checkout ---------- */
function checkoutVariantEditor(){
  const lines=cartLines().filter(i=>{const p=prod(i.id);return p&&p.vars&&p.vars.length;});
  if(!lines.length) return "";
  return `<div class="panel" style="margin-top:16px"><h3>Confirm size, colour &amp; options</h3>
    <p class="muted" style="font-size:12px;margin-top:-6px">Please confirm every applicable option before placing your order. Products without options stay unchanged.</p>
    ${lines.map(i=>{const p=prod(i.id);const ok=!!i.v;return `<div class="field"><label class="label">${esc(p.name)} <span style="color:var(--err)">*</span></label><select class="select" onchange="setCheckoutVariant('${p.id}','${encodeURIComponent(i.v||"")}',this.value)"><option value="">Select ${esc(varLabel(p))}</option>${p.vars.map(v=>`<option value="${esc(v.la||v.label)}" ${i.v===(v.la||v.label)?"selected":""}>${esc(v.la||v.label)} · ${fmt(salePrice(p,v.pr||v.price||p.price))}</option>`).join("")}</select>${!ok?`<div style="font-size:11px;color:var(--err);margin-top:4px">Required before checkout</div>`:""}</div>`;}).join("")}
  </div>`;
}
function checkoutVariantsValid(){ return cartLines().every(i=>{const p=prod(i.id);return !p.vars||!p.vars.length||(i.v && p.vars.some(v=>(v.la||v.label)===i.v));}); }
function setCheckoutVariant(id,from,to){
  const p=prod(id); if(!p||!to) return;
  try{from=decodeURIComponent(from||"");}catch(e){from=from||"";}
  const item=cart.find(i=>i.id===id && (i.v||"")===String(from||"")); if(!item) return;
  const other=cart.find(i=>i!==item && i.id===id && (i.v||"")===to);
  if(other){ other.qty=Math.min(p.stock,other.qty+item.qty); cart=cart.filter(x=>x!==item); }
  else { item.v=to; item.price=salePrice(p,(p.vars.find(v=>(v.la||v.label)===to)||{}).pr||p.price); }
  saveAll(); render();
}
/* ---------- CHECKOUT (Advance Payment / Cash on Delivery) ----------
   Owner's spec: "checkout ke wqt do options ho — advanced payment, cash on
   delivery. COD par address/info/email/number liya jaye, order PENDING bane,
   20% advance milne par admin CONFIRM kare, phir delivery days ka countdown
   chale." Everything below is that flow, plus the confirmation popup the owner
   reported missing ("popup while checkout"). */
let payMode = "advance";        // "advance" | "cod"
let checkoutDraft = {};         // typed address survives re-renders (coupon, pay switch)
function loadCheckoutDraft(){
  try{
    const d = store.get("nukto.checkoutDraft", null);
    if(d && typeof d === "object") checkoutDraft = d;
  }catch(e){}
}
function saveCheckoutDraft(){
  const g = id => { const e=$id(id); return e ? String(e.value==null?"":e.value).trim() : ""; };
  const next = {name:g("dname"), phone:g("dphone"), email:g("demail"), addr:g("daddr"),
                city:g("dcity"), province:g("dprov"), postal:g("dpost"), note:g("dnote")};
  Object.keys(next).forEach(k=>{ if(next[k]) checkoutDraft[k]=next[k]; });
  store.set("nukto.checkoutDraft", checkoutDraft);
  return checkoutDraft;
}
function clearCheckoutDraft(){ checkoutDraft={}; try{ store.del("nukto.checkoutDraft"); }catch(e){} }
/* typing in the address fields keeps the draft + refreshes the zone-wise delivery line */
function onAddrInput(){
  saveCheckoutDraft();
  const a=checkoutAddress();
  const fee=deliveryFee();
  const lbl=$id("delivLine");
  if(lbl){
    lbl.innerHTML = `<span>Delivery <span class="muted" style="font-weight:600">· ${esc(zoneLabelFor(a.city,a.province))}</span></span>`+
      `<b style="color:var(--emerald-d)">${fee===0?"FREE 🎉":fmt(fee)}</b>`;
  }
  const z=$id("delivZoneHint");
  if(z) z.textContent = a.city||a.province ? ("Zone: "+zoneLabelFor(a.city,a.province)) : "City/Province likhein — delivery charge usi ke hisaab se lagega";
  const adv=$id("codAdvanceBox");
  if(adv) adv.innerHTML = codRuleHTML();
}
function codRuleHTML(){
  const sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee(), taxTotal=(typeof checkoutTaxTotal==="function"?checkoutTaxTotal():0);
  const total=round2(sub-disc+del+taxTotal);
  const pct=codAdvancePct(), advAmt=codAdvanceAmount(total), due=codDueAmount(total);
  return `<span class="big">💰 ${pct}% advance payment zaroori hai — Rs. ${fmt2(advAmt)}</span>
    <b>Order pehle PENDING banta hai.</b> ${pct}% advance (Rs. ${fmt2(advAmt)}) milne ke baad admin aapka order
    <b>CONFIRMED</b> karta hai, phir delivery days ka countdown shuru hota hai.
    Baqi <b>Rs. ${fmt2(due)}</b> parcel milte waqt cash (Cash on Delivery).
    <ol class="cod-steps">
      <li>Order place karein → status <b>PENDING</b></li>
      <li>${pct}% advance EasyPaisa / JazzCash par bhejein (number neeche hai)</li>
      <li>Admin payment check kar ke <b>CONFIRMED</b> karega</li>
      <li>Admin delivery days set karega → aapko countdown dikhega (5 → 4 → 3 …)</li>
      <li>Parcel par baqi amount cash dein → <b>ORDER RECEIVED</b></li>
    </ol>
    <div style="margin-top:8px;font-size:12.5px"><b>Waja:</b> return ki surat mein delivery charges hamari zimmedari aate hain,
    is liye <b>without advance koi confirmation nahi</b>.</div>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
      <span class="pill info">EasyPaisa: ${esc(settings.easypaisa)}</span>
      <span class="pill info">JazzCash: ${esc(settings.jazzcash)}</span>
      <a class="pill ok" style="text-decoration:none" target="_blank" rel="noopener"
         href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}?text=${encodeURIComponent("Assalam-o-Alaikum! Mera COD order hai. Main "+pct+"% advance (Rs. "+advAmt+") bhej raha hoon. Order ID: ")}">💬 WhatsApp par advance bhejein</a>
    </div>`;
}
function payModePick(m){
  saveCheckoutDraft();
  payMode = (m==="cod") ? "cod" : "advance";
  render();
  toast(payMode==="cod" ? "🚚 Cash on Delivery — "+codAdvancePct()+"% advance zaroori hai" : "💳 Advance Payment selected");
}
function pmPick(el){ document.querySelectorAll('.radio').forEach(r=>r.classList.remove('on')); el.classList.add('on'); saveCheckoutDraft(); }
function checkout(){
  if(!cartLines().length) return `<div class="wrap"><div class="empty"><div class="e">🛒</div><p>Your cart is empty.</p><a class="btn btn-emerald" href="#products">Shop Now</a></div></div>`;
  if(!user) return `<div class="wrap"><div class="auth-card"><h2>Login to Checkout</h2><p class="sub">You need an account to place an order.</p><a href="#login" class="btn btn-emerald" style="width:100%;justify-content:center">Go to Login</a><a href="#signup" class="btn btn-outline" style="width:100%;justify-content:center;margin-top:8px">Create Account</a></div></div>`;
  loadCheckoutDraft();
  const taxes=ensureCheckoutTaxes();
  const bal=user?user.walletBalance:0, sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee(), taxTotal=taxes.total||0, total=round2(sub-disc+del+taxTotal);
  const canWallet=bal>=total;
  const addr=checkoutAddress();
  const pct=codAdvancePct(), advAmt=codAdvanceAmount(total), dueAmt=codDueAmount(total);
  const d=checkoutDraft;
  const codOn = settings.codEnabled!==false;
  return `
  <div class="wrap">
    <h1>Checkout</h1>
    <div class="two" style="margin-top:14px;grid-template-columns:2fr 1fr">
      <div>
        <div class="panel"><h3>Step 1 · Delivery Information</h3>
          <div class="grid2"><div class="field"><label class="label">Full Name *</label><input class="input" id="dname" value="${esc(d.name||user.fullName||"")}" oninput="saveCheckoutDraft()" autocomplete="name"></div>
          <div class="field"><label class="label">Phone *</label><input class="input" type="tel" inputmode="numeric" id="dphone" value="${esc(d.phone||user.phone||"")}" maxlength="14" placeholder="03XXXXXXXXX" oninput="saveCheckoutDraft()" autocomplete="tel"></div></div>
          <div class="field"><label class="label">Email *</label><input class="input" type="email" id="demail" value="${esc(d.email||user.email||"")}" placeholder="you@example.com" oninput="saveCheckoutDraft()" autocomplete="email"><div class="muted" style="font-size:11px;margin-top:4px">Order updates + confirmation isi email par jayenge.</div></div>
          <div class="field"><label class="label">Full Delivery Address * <span class="muted">(house no., street, mohallah/area)</span></label><textarea class="textarea" id="daddr" oninput="saveCheckoutDraft()" placeholder="House #, street, area, land-mark — pura address likhein">${esc(d.addr||"")}</textarea></div>
          <div class="grid2"><div class="field"><label class="label">City *</label><input class="input" id="dcity" placeholder="City e.g. Lahore" value="${esc(d.city||user.city||"")}" oninput="onAddrInput()" list="cityList">${user.city&&!d.city?`<div style="font-size:11px;color:var(--muted);margin-top:4px">Profile se: ${esc(user.city)} — badal sakte hain</div>`:""}</div>
          <div class="field"><label class="label">Province *</label><input class="input" id="dprov" placeholder="Province e.g. Punjab" value="${esc(d.province||user.province||"")}" oninput="onAddrInput()" list="provList"></div></div>
          <datalist id="cityList">${[...new Set(deliveryZones().map(z=>String(z.cities||"").split(",")[0]).filter(Boolean))].map(c=>`<option value="${esc(c.trim())}">`).join("")}</datalist>
          <datalist id="provList">${["Sindh","Punjab","Islamabad","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"].map(c=>`<option value="${c}">`).join("")}</datalist>
          <div class="grid2"><div class="field"><label class="label">Postal Code</label><input class="input" id="dpost" value="${esc(d.postal||"")}" oninput="saveCheckoutDraft()"></div><div class="field"><label class="label">Delivery Note</label><input class="input" id="dnote" value="${esc(d.note||"")}" oninput="saveCheckoutDraft()" placeholder="e.g. sham ko call karein"></div></div>
          <div class="notice info" style="margin-bottom:0"><b>🚚 Delivery charge city / province ke hisaab se:</b>
            <div id="delivZoneHint" class="muted" style="font-size:12.5px;margin-top:4px">${addr.city||addr.province?("Zone: "+esc(zoneLabelFor(addr.city,addr.province))):"City/Province likhein — delivery charge usi ke hisaab se lagega"}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${deliveryZones().map(z=>`<span class="pill neutral">${esc(z.label)} — ${fmt(z.fee)}</span>`).join("")}</div>
          </div>
        </div>
        ${checkoutVariantEditor()}
        <div class="panel" style="margin-top:16px"><h3>Step 2 · Payment Method</h3>
          <div class="pay-opts">
            <label class="pay-opt ${payMode==="advance"?"on":""}" id="po_advance">
              <span class="po-tag">Foran confirm</span>
              <span class="po-t">💳 Advance Payment</span>
              <span class="po-d">Poora amount abhi pay karein (${esc(WALLET_NAME)} / EasyPaisa / JazzCash). Payment verify hote hi order <b>CONFIRMED</b> — koi advance-condition nahi.</span>
              <input type="radio" name="paymode" value="advance" ${payMode==="advance"?"checked":""} onchange="payModePick('advance')">
            </label>
            ${codOn?`<label class="pay-opt ${payMode==="cod"?"on":""}" id="po_cod">
              <span class="po-tag">${pct}% advance zaroori</span>
              <span class="po-t">🚚 Cash on Delivery (COD)</span>
              <span class="po-d">Parcel par cash — lekin order confirm karne ke liye <b>${pct}% advance (Rs. ${fmt2(advAmt)})</b> dena zaroori hai. Pehle <b>PENDING</b>, advance ke baad <b>CONFIRMED</b>.</span>
              <input type="radio" name="paymode" value="cod" ${payMode==="cod"?"checked":""} onchange="payModePick('cod')">
            </label>`:`<label class="pay-opt" style="opacity:.6;cursor:not-allowed"><span class="po-t">🚚 Cash on Delivery</span><span class="po-d">Admin ne COD abhi band kar rakha hai.</span></label>`}
          </div>
          ${payMode==="cod"&&codOn?`<div class="cod-rule" id="codAdvanceBox" style="margin-top:14px">${codRuleHTML()}</div>`:codOn?"":`<div class="notice warn">COD band hai — Advance Payment se order karein.</div>`}
          ${payMode==="advance"?`<div class="pay-sub">
            <label class="radio on" onclick="pmPick(this,event)"><input type="radio" name="pm" value="wallet" checked> 👛 ${esc(WALLET_NAME)} — <b>${fmt2(bal)}</b> balance ${canWallet?"":"(kam hai — doosra tareeqa chunein)"}</label>
            <label class="radio" onclick="pmPick(this,event)"><input type="radio" name="pm" value="easypaisa"> <span class="pay-brand ep"><span class="pay-mark">e</span><span><b>easypaisa</b><small>Mobile wallet</small></span></span> <span> ${esc(settings.easypaisa)}</span></label>
            <label class="radio" onclick="pmPick(this,event)"><input type="radio" name="pm" value="jazzcash"> <span class="pay-brand jc"><span class="pay-mark">JC</span><span><b>JazzCash</b><small>Mobile wallet</small></span></span> <span> ${esc(settings.jazzcash)}</span></label>
          </div>`:`<input type="hidden" name="pm_hidden" value="cod">`}
        </div>
        <div class="panel" style="margin-top:16px"><h3>Step 3 · Order Review</h3>
          <div class="row" style="border-bottom:0"><div style="flex:1"><b>${cartCount()} item(s)</b></div><b>${fmt(sub)}</b></div>
          <div class="field" style="margin-top:8px"><label class="label">Discount / Coupon Code</label><div class="form-row"><input class="input" id="promo_input" placeholder="e.g. MKCA10" autocomplete="off" spellcheck="false" style="flex:1;margin:0;text-transform:uppercase"><button class="btn btn-gold" style="margin:0" onclick="applyCoupon($id('promo_input').value)">Apply</button></div></div>
          ${disc?`<div class="summary-line" style="color:var(--emerald-d)"><span>Discount (${promo.code}${promo.type==="pct"?" — "+promo.value+"%":promo.type==="flat"?" — Rs."+promo.value:""}) <a href="#" onclick="removeCoupon();return false" style="color:var(--err);font-size:12px">remove</a></span><b>−${fmt(disc)}</b></div>`:""}
          <div class="summary-line" id="delivLine"><span>Delivery <span class="muted" style="font-weight:600">· ${esc(zoneLabelFor(addr.city,addr.province))}</span></span><b style="color:var(--emerald-d)">${del===0?"FREE 🎉":fmt(del)}</b></div>
          ${chargesBoxHTML()}
          <div class="summary-line total"><span>Total Payable</span><span>${fmt2(total)}</span></div>
          ${payMode==="cod"?`<div class="summary-line"><span>Advance now (${pct}%)</span><b style="color:#8A5A06">${fmt2(advAmt)}</b></div>
          <div class="summary-line"><span>Cash on delivery (baqi)</span><b>${fmt2(dueAmt)}</b></div>`:""}
          ${payMode==="cod"?`<div class="notice warn"><b>⚠️ ${pct}% advance payment zaroori hai.</b> Order <b>PENDING</b> rahega jab tak advance nahi milta. Advance milte hi admin <b>CONFIRMED</b> karega aur delivery days set karega. <b>Without advance — no confirmation.</b>
            <span class="urdu"><b>⚠️ ${pct}% ایڈوانس پیمنٹ ضروری ہے</b><br>آپ کا آرڈر پہلے <b>PENDING</b> رہے گا۔ ایڈوانس ملنے کے بعد ایڈمن آرڈر کنفرم کرے گا۔ ایڈوانس کے بغیر کوئی کنفرمیشن نہیں۔</span></div>`:
          `<div class="notice info"><b>💳 Advance Payment:</b> poora amount abhi — order foran confirm, delivery timeline admin set karega.</div>`}
          <div class="notice info"><b>🚚 Delivery:</b> ${esc(settings.deliveryNote)} — is order par <b>${del===0?"FREE delivery":fmt(del)}</b> (${esc(zoneLabelFor(addr.city,addr.province))}).<span class="urdu" style="color:#4C2FBF">🚚 اس آرڈر پر ڈیلیوری چارج ${del===0?"مفت":fmt(del)} لاگو ہوگا۔</span></div>
          <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="reviewOrderPopup()" ${checkoutVariantsValid()?"":"disabled"}>🧾 Review &amp; Place Order</button>
          ${checkoutVariantsValid()?'':'<p style="font-size:12px;color:var(--err);text-align:center;margin:8px 0 0">Select all required size / colour options above.</p>'}
        </div>
      </div>
      <div class="panel"><h3>Order Summary</h3>
        ${cartLines().map(i=>{const p=prod(i.id);return `<div class="summary-line"><span class="line-clamp2">${p.emoji} ${esc(p.name)}${i.v?` · ${esc(i.v)}`:""} ×${i.qty}</span><span>${fmt(cartUnit(i)*i.qty)}</span></div>`;}).join("")}
        ${disc?`<div class="summary-line" style="color:var(--emerald-d)"><span>Discount</span><b>−${fmt(disc)}</b></div>`:""}
        <div class="summary-line"><span>Delivery</span><span>${del===0?"FREE":fmt(del)}</span></div>
        ${chargesBoxHTML("side")}
        <div class="divider"></div>
        <div class="summary-line total"><span>Total</span><span>${fmt2(total)}</span></div>
        ${payMode==="cod"?`<div class="summary-line"><span>Advance (${pct}%)</span><b style="color:#8A5A06">${fmt2(advAmt)}</b></div><div class="summary-line"><span>Due on delivery</span><b>${fmt2(dueAmt)}</b></div>`:""}
        <div class="notice ${payMode==="cod"?"warn":"info"}" style="margin-top:12px">${payMode==="cod"?`<b>PENDING → CONFIRMED → ON THE WAY → RECEIVED</b><br>Advance ${pct}% ke baghair confirmation nahi hoti.`:`<b>Advance payment</b> — order foran confirm hota hai.`}</div>
      </div>
    </div>
  </div>`;
}
/* ---------- POPUP WHILE CHECKOUT (owner: "ek cheez missing hai — popup while checkout") ----------
   Nothing is written until the shopper reads the summary in this popup and taps
   "Confirm & Place Order". It also doubles as the COD advance explainer. */
function reviewOrderPopup(){
  saveCheckoutDraft();
  const bad=cartStockIssues();
  if(bad.length){ toast("Kuch items out of stock hain — cart update karein"); render(); return; }
  if(!checkoutVariantsValid()){ toast("Pehle size / colour / option select karein"); return; }
  const d=checkoutDraft;
  const emailEl=$id("demail"); const email=emailEl?emailEl.value.trim():(user.email||"");
  if(!d.name || d.name.length<3){ toast("Delivery ke liye poora naam likhein"); return; }
  if(!isValidPhone(d.phone)){ toast("Phone number sahi nahi ❌ — 03XXXXXXXXX"); return; }
  if(!email || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)){ toast("Sahi email likhein — order updates wahin jayenge"); return; }
  if(!d.addr || d.addr.length<12){ toast("Poora delivery address likhein (house no, street, area)"); return; }
  if(!d.city){ toast("City likhein — delivery charge city ke hisaab se lagta hai"); return; }
  const taxes=ensureCheckoutTaxes();
  const sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee(), taxTotal=taxes.total||0, total=round2(sub-disc+del+taxTotal);
  const isCod = payMode==="cod";
  const pct=codAdvancePct(), advAmt=codAdvanceAmount(total), dueAmt=codDueAmount(total);
  const pmSel=document.querySelector('input[name="pm"]:checked');
  const pm = isCod ? "cod" : (pmSel?pmSel.value:"wallet");
  const pmLabel = {cod:"🚚 Cash on Delivery ("+pct+"% advance)",wallet:"👛 "+WALLET_NAME,easypaisa:"💚 EasyPaisa (advance)",jazzcash:"❤️ JazzCash (advance)"}[pm]||pm;
  openModal(`<h3>🧾 Confirm your order</h3>
    <div class="panel" style="box-shadow:none;padding:14px">
      ${cartLines().map(i=>{const p=prod(i.id);return `<div class="summary-line"><span class="line-clamp2">${esc(decodeHTML(p.name).slice(0,44))}${i.v?` · ${esc(i.v)}`:""} ×${i.qty}</span><b>${fmt(cartUnit(i)*i.qty)}</b></div>`;}).join("")}
      <div class="divider"></div>
      <div class="summary-line"><span>Subtotal</span><b>${fmt2(sub)}</b></div>
      ${disc?`<div class="summary-line"><span>Discount (${esc(promo?promo.code:"")})</span><b>−${fmt2(disc)}</b></div>`:""}
      <div class="summary-line"><span>Delivery · ${esc(zoneLabelFor(d.city,d.province))}</span><b>${del===0?"FREE":fmt2(del)}</b></div>
      ${taxTotal?`<div class="summary-line"><span>Taxes &amp; charges</span><b>${fmt2(taxTotal)}</b></div>`:""}
      <div class="summary-line total"><span>Total Payable</span><span>${fmt2(total)}</span></div>
      ${isCod?`<div class="summary-line"><span>Advance now (${pct}%)</span><b style="color:#8A5A06">${fmt2(advAmt)}</b></div>
               <div class="summary-line"><span>Cash on delivery</span><b>${fmt2(dueAmt)}</b></div>`:""}
    </div>
    <div class="panel" style="box-shadow:none;padding:14px;margin-top:10px">
      <div class="summary-line"><span>👤 Name</span><b>${esc(d.name)}</b></div>
      <div class="summary-line"><span>📞 Phone</span><b>${esc(prettyPhone(d.phone))}</b></div>
      <div class="summary-line"><span>✉️ Email</span><b>${esc(email)}</b></div>
      <div class="summary-line"><span>📍 Address</span><b class="muted" style="text-align:right">${esc(d.addr)}, ${esc(d.city)}${d.province?", "+esc(d.province):""}${d.postal?" — "+esc(d.postal):""}</b></div>
      <div class="summary-line"><span>💳 Payment</span><b>${esc(pmLabel)}</b></div>
    </div>
    ${isCod?`<div class="cod-rule" style="margin-top:12px"><span class="big">⏳ Order PENDING banega</span>
      ${pct}% advance (<b>Rs. ${fmt2(advAmt)}</b>) milne ke baad admin <b>CONFIRMED</b> karega, phir delivery days ka countdown chalega.
      Baqi <b>Rs. ${fmt2(dueAmt)}</b> parcel par cash. <b>Without advance — no confirmation.</b></div>`
      :`<div class="notice info" style="margin-top:12px"><b>💳 Advance Payment:</b> order place hote hi payment details khulengi — payment verify hote hi order <b>CONFIRMED</b>.</div>`}
    <div style="display:flex;gap:10px;margin-top:14px">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">← Edit order</button>
      <button class="btn btn-emerald" style="flex:1.4;justify-content:center" onclick='confirmReviewPopup(${JSON.stringify(total)},"${esc(pm)}","${esc(email).replace(/"/g,"&quot;")}")'>✅ Confirm &amp; Place Order</button>
    </div>`);
}
function confirmReviewPopup(total, pm, email){
  closeModal();
  const d=saveCheckoutDraft();
  if(email && d) { d.email=email; }
  if(pm==="cod"){ finalizeOrder("cod", total, false, undefined, "", null, email); }
  else { placeOrderWith(pm, total, email); }
}
function applyCoupon(code){
  code=String(code||"").trim().toUpperCase();
  const c=coupons.find(x=>x.code.toUpperCase()===code);
  if(!c){ toast("Invalid coupon code ❌"); return; }
  if(!c.active){ toast("This coupon is no longer active"); return; }
  if(c.start && new Date(c.start)>new Date()){ toast("⏳ Ye coupon abhi active nahi (start "+c.start+")"); return; }
  if(c.expiry && new Date(c.expiry)<new Date()){ toast("This coupon has expired"); return; }
  if(c.maxUses && (c.uses||0)>=c.maxUses){ toast("Coupon usage limit reached"); return; }
  if(c.minOrder && cartSubtotal()<c.minOrder){ toast("Minimum order of Rs. "+c.minOrder.toLocaleString()+" required"); return; }
  const _cu=store.get("nukto.couponUse",{}), _ck=(user?user.email||user.username:"guest")+":"+c.code;
  if((_cu[_ck]||0)>=1){ toast("You have already used coupon "+c.code); return; }
  _cu[_ck]=(_cu[_ck]||0)+1; store.set("nukto.couponUse",_cu);
  promo={code:c.code, type:c.type, value:c.value, minOrder:c.minOrder};
  saveAll(); render();
  const msg = c.type==="pct"?("— "+c.value+"% off"):c.type==="flat"?("— Rs. "+c.value+" off"):"— free delivery";
  toast("🎟️ "+c.code+" applied "+msg);
}
function removeCoupon(){ promo=null; saveAll(); render(); toast("Coupon removed"); }
let pendingOrder={};
/* placeOrder() = the button path (kept for every existing caller); the popup path
   calls placeOrderWith() with the method the shopper confirmed.
   COD never opens the "send full payment" modal — it books a PENDING order and
   shows the advance-payment instructions instead. */
async function placeOrder(){
  saveCheckoutDraft();
  const isCod = payMode==="cod";
  const sel = document.querySelector('input[name="pm"]:checked');
  const pm = isCod ? "cod" : (sel ? sel.value : "wallet");
  const taxTotal=checkoutTaxTotal();
  const sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee(), total=round2(sub-disc+del+taxTotal);
  return placeOrderWith(pm, total, ($id("demail")?$id("demail").value.trim():""));
}
async function placeOrderWith(pm, total, email){
  const bad=cartStockIssues();
  if(bad.length){ toast("Cart update chahiye — kuch items out of stock hain"); render(); return; }
  if(!checkoutVariantsValid()){ toast("Pehle size / colour / option confirm karein"); return; }
  total = round2(total);
  if(pm==="wallet" && (user?user.walletBalance:0) < total){ toast("Insufficient wallet balance ❌"); return; }
  // server-side: stock lock + real prices + coupon/wallet validation (agar backend configured hai)
  const sv=await secureOrder(pm);
  if(sv===false) return;                 // server ne reject kiya — order block
  if(sv) pendingSecure=sv;               // authoritative id/total finalizeOrder use karega
  const authTotal = sv ? sv.total : total;
  if(pm==="cod"){ codModal(sv?sv.id:undefined, authTotal, email); return; }
  if(pm==="wallet"){ finalizeOrder("wallet", authTotal, true, sv?sv.id:undefined, "", null, email); }
  else { paymentModal(pm, authTotal, email); }
}
/* ---------- COD confirmation popup: 20% advance instructions ---------- */
function codModal(id, total, email){
  const pct=codAdvancePct(), adv=codAdvanceAmount(total), due=codDueAmount(total);
  const oid = id || ("ORD-"+Math.floor(1000+Math.random()*9000));
  pendingOrder={pm:"cod",total:total,_id:oid,acc:settings.easypaisa,email:email||"",advance:adv,pct:pct};
  const waText=encodeURIComponent("Assalam-o-Alaikum! Mera COD order "+oid+" hai.\nTotal: Rs. "+total+"\nAdvance ("+pct+"%): Rs. "+adv+"\nMain advance EasyPaisa/JazzCash par bhej raha hoon — order CONFIRM kar dein. Shukriya!");
  openModal(`<h3>🚚 Cash on Delivery — order PENDING book ho raha hai</h3>
    <div class="cod-rule"><span class="big">💰 ${pct}% advance = Rs. ${fmt2(adv)}</span>
      Ye amount abhi bhejein. Admin payment dekh kar aapka order <b>PENDING → CONFIRMED</b> karega
      aur delivery days set karega. Baqi <b>Rs. ${fmt2(due)}</b> parcel milte waqt cash.
      <div style="margin-top:6px"><b>Without advance — no confirmation.</b></div></div>
    <div class="panel" style="box-shadow:none;margin-top:12px">
      <div class="summary-line"><span>Order ID</span><b>${esc(oid)}</b></div>
      <div class="summary-line"><span>Total</span><b>${fmt2(total)}</b></div>
      <div class="summary-line"><span>Advance now (${pct}%)</span><b style="color:#8A5A06">${fmt2(adv)}</b></div>
      <div class="summary-line"><span>Cash on delivery</span><b>${fmt2(due)}</b></div>
      <div class="summary-line"><span>easypaisa</span><b>${esc(settings.easypaisa)}</b></div>
      <div class="summary-line"><span>JazzCash</span><b>${esc(settings.jazzcash)}</b></div>
    </div>
    <div style="display:flex;gap:8px;margin:12px 0">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="copyPay('${esc(settings.easypaisa)}',${adv})">📋 Copy advance details</button>
      <a class="btn btn-gold" style="flex:1;justify-content:center" href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}?text=${waText}" target="_blank" rel="noopener">💬 WhatsApp</a>
    </div>
    <div class="field"><label class="label">Advance Transaction ID (TID) — jaldi confirmation ke liye</label>
      <input class="input" id="pay_ref" placeholder="e.g. 9135571024" maxlength="40"></div>
    <div class="field"><label class="label">Advance Screenshot (optional)</label>
      <input class="input" type="file" accept="image/*" onchange="pickOrderProof(this)">
      <div id="pay_proof_hint" class="muted" style="font-size:12px;margin-top:4px"></div></div>
    <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="confirmCodOrder()">✅ Place COD Order (PENDING)</button>
    <button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:8px" onclick="closeModal()">← Wapas</button>`);
}
function confirmCodOrder(){
  const refEl=$id("pay_ref"); const ref=refEl?refEl.value.trim():"";
  if(ref && !/^[A-Za-z0-9-]{4,40}$/.test(ref)){ toast("Sahi Transaction ID likhein ya khali chhorein"); return; }
  const po=pendingOrder||{};
  finalizeOrder("cod", po.total, false, po._id, ref, _orderProof, po.email||"");
  _orderProof=null; closeModal();
}
function paymentModal(pm,total,email){
  const acc = pm==="easypaisa"?settings.easypaisa:settings.jazzcash;
  const name = pm==="easypaisa"?"EasyPaisa":"JazzCash";
  const link = pm==="easypaisa"?"https://www.easypaisa.com.pk/":"https://www.jazzcash.com.pk/";
  pendingOrder={pm,total,_id:"ORD-"+Math.floor(1000+Math.random()*9000),acc,email:email||""};
  const waText=encodeURIComponent("Assalam! Main Manesh Kumar Commission Agent par order karna chahta hoon.\nAmount: "+fmt2(total)+"\nPayment Method: "+name+"\nAccount Number: "+acc+"\nOrder ID: "+pendingOrder._id+"\nScreenshot baad mein bhejunga. Shukriya!");
  openModal(`<h3>${pm==="easypaisa"?"💚":"❤️"} Pay via ${name}</h3>
    <div class="notice info"><b>Send the exact amount to the account below</b>, then tap <b>"I have sent the payment"</b>.</div>
    <div class="panel">
      <div class="summary-line"><span>Amount</span><b>${fmt2(total)}</b></div>
      <div class="summary-line"><span>${name} Account</span><b>${esc(acc)}</b></div>
      <div class="summary-line"><span>Account Name</span><b>${esc(settings.storeName)}</b></div>
      <div class="summary-line"><span>Order ID</span><b>${pendingOrder._id}</b></div>
    </div>
    <div style="display:flex;gap:8px;margin:12px 0">
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="copyPay('${esc(acc)}',${total})">📋 Copy details</button>
      <a class="btn btn-emerald" style="flex:1;justify-content:center" href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}?text=${waText}" target="_blank" rel="noopener">💬 Send on WhatsApp</a>
    </div>
    <div class="field"><label class="label">Transaction ID (TID) — optional but fast verification</label><input class="input" id="pay_ref" placeholder="e.g. 9135571024" maxlength="40"></div>
    <div class="field"><label class="label">Payment Screenshot</label><input class="input" type="file" accept="image/*" onchange="pickOrderProof(this)"><div id="pay_proof_hint" class="muted" style="font-size:12px;margin-top:4px"></div></div>
    <a class="btn btn-primary" style="width:100%;justify-content:center;margin-bottom:8px" href="${link}" target="_blank" rel="noopener">↗ Open ${name} to pay</a>
    <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="confirmPaid()">✅ I have sent the payment</button>
  `);
}
function copyPay(acc,total){
  const txt=acc+" | Amount Rs. "+total;
  /* safeCopyText() is the ONLY clipboard writer in this app: it refuses anything
     shaped like a Windows command (cmd /d /q /c ..., wscript, %LOCALAPPDATA%). */
  if(safeCopyText(txt)) toast("Copied ✅ "+acc+" + Rs. "+total);
  else toast("Copy: "+txt);
}
let _orderProof=null;
function pickOrderProof(input){ _orderProof=null; const f=input.files&&input.files[0]; const hint=$id("pay_proof_hint"); if(!f){if(hint)hint.textContent="";return;} if(hint)hint.textContent="Reading…";
  _readProof(f).then(url=>{_orderProof=url; if(hint)hint.textContent="✅ "+f.name+" ready";}).catch(e=>{if(hint)hint.textContent="⚠️ "+e.message;});
}
function confirmPaid(){
  const pm=pendingOrder.pm, total=pendingOrder.total, id=pendingOrder._id;
  const refEl=$id("pay_ref"); const ref=refEl?refEl.value.trim():"";
  if(ref && !/^[A-Za-z0-9-]{4,40}$/.test(ref)){ toast("Sahi Transaction ID likhein ya field khali chhorein"); return; }
  finalizeOrder(pm,total,false,id,ref,_orderProof,pendingOrder.email||""); _orderProof=null; closeModal();
}
function finalizeOrder(pm,total,wallet,id,payRef,proof,email){
  if(!id){ if(finalizeOrder._busy){ toast("Order already submitting — please wait"); return; } finalizeOrder._busy=true; }
  const taxTotal=checkoutTaxTotal();
  const sub=cartSubtotal(), disc=cartDisc(), del=deliveryFee();
  if(!id && pendingSecure && pendingSecure.id){ id=pendingSecure.id; total=pendingSecure.total; }
  pendingSecure=null;
  total=round2(total);
  let oid=id;
  if(!oid){ do{ oid="ORD-"+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10); } while(orders.some(o=>o.id===oid)); }
  // delivery info: live fields first, saved draft second (the popup path re-renders)
  const d=saveCheckoutDraft();
  const gv=k=>{ const e=$id(k); return (e && String(e.value||"").trim()) ? String(e.value).trim() : String(d[({dname:"name",dphone:"phone",daddr:"addr",dcity:"city",dprov:"province",dpost:"postal",dnote:"note",demail:"email"})[k]]||""); };
  const dName=gv("dname"), dPhone=gv("dphone"), dAddr=gv("daddr"), dCity=gv("dcity"),
        dProv=gv("dprov"), dPost=gv("dpost"), dNote=gv("dnote"), dEmail=(email||gv("demail")||(user&&user.email)||"").trim();
  if(!dName||dName.length<3){ toast("Delivery ke liye poora naam likhein"); finalizeOrder._busy=false; return; }
  if(!isValidPhone(dPhone)){ toast("Phone number is not correct ❌ — 03XXXXXXXXX (11 digits, starts with 03)"); finalizeOrder._busy=false; return; }
  if(!dAddr||dAddr.length<12){ toast("Poora delivery address likhein (house no, street, area)"); finalizeOrder._busy=false; return; }
  if(!dEmail || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(dEmail)){ toast("Sahi email likhein — order updates wahin jayenge"); finalizeOrder._busy=false; return; }
  if(wallet && (user.walletBalance||0)<total){ toast("Wallet balance kam hai ❌ — pehle Top Up karein"); finalizeOrder._busy=false; return; }
  const isCod = (pm==="cod");
  const pct = codAdvancePct();
  const advanceAmount = isCod ? codAdvanceAmount(total) : (wallet ? total : total);
  const zone = zoneLabelFor(dCity, dProv);
  const order={id:oid,userId:user?user.id:"",userEmail:dEmail,
    items:cartLines().map(i=>({id:i.id,qty:i.qty,v:i.v||"",price:cartUnit(i),name:(prod(i.id)||{}).name||""})),
    total,subtotal:sub,discount:disc,taxTotal,taxes:checkoutTaxLines(),pm,
    payRef:payRef||"", payProofId:"",
    paymentStatus:wallet?"verified":"pending",
    orderStatus:"pending", deliveryStatus:"pending",
    /* --- COD / advance-payment lifecycle (owner's flow) --- */
    payMode: isCod ? "cod" : "advance",
    advancePercent: isCod ? pct : 100,
    advanceAmount: isCod ? codAdvanceAmount(total) : total,
    dueOnDelivery: isCod ? codDueAmount(total) : 0,
    advanceStatus: wallet ? "paid" : (isCod ? (payRef ? "claimed" : "unpaid") : (isCod?"unpaid":"pending")),
    advanceRef: isCod ? (payRef||"") : (payRef||""),
    confirmedAt:"", etaDays:0, etaDate:"", statusNote:"",
    deliveryName:dName, deliveryPhone:normalizePhone(dPhone),
    deliveryAddress:dAddr, deliveryCity:dCity,
    deliveryProvince:dProv, deliveryPostal:dPost,
    deliveryNote:dNote, deliveryZone:zone, deliveryFee:del,
    date:new Date().toISOString().slice(0,10),
    placedAt:new Date().toISOString()};
  if(proof){ const pid="PF-"+oid.replace(/[^A-Z0-9]/gi,"").toUpperCase(); PROOFS[pid]=proof; _saveProofs(); order.payProofId=pid; }
  orders.unshift(order);
  if(wallet){ user.walletBalance=round2(user.walletBalance-total); }
  txns.unshift({id:"T-"+Date.now().toString(36).toUpperCase().slice(-6),type:"purchase",amount:total,method:pm,status:wallet?"approved":"pending",date:order.date,ref:oid,userId:user?user.id:"",userName:user?user.fullName:"",userEmail:dEmail});
  cartLines().forEach(i=>{ const p=prod(i.id); if(p) p.stock=Math.max(0,p.stock-i.qty); });
  if(promo){ const c=coupons.find(x=>x.code===promo.code); if(c) c.uses=(c.uses||0)+1; }
  analytics.addCarts=0; analytics.orders=(analytics.orders||0)+1;
  cart=[]; promo=null; resetCheckoutTaxes(); clearCheckoutDraft(); payMode="advance";
  finalizeOrder._busy=false;
  saveAll(); renderHeader(); pushCloudOrder(order);
  toast(isCod?("🚚 COD order PENDING — "+pct+"% advance (Rs. "+fmt2(order.advanceAmount)+") bhejein")
             :(wallet?"Order placed successfully! 🎉":"Order placed — payment verification pending ⏳"));
  try{ sendOrderEmail(order); }catch(e){ console.error("order email:", e); }
  location.hash="confirmation:"+oid;
}
/* Orders are pushed to Supabase as well as kept locally, so the admin sees the
   same order on any device (best-effort: offline never blocks a customer). */
function pushCloudOrder(o){
  try{
    if(!supabase.url||!supabase.key||!o) return;
    const row={id:o.id, user_id:o.userId||"", user_email:o.userEmail||"", items:o.items, total:o.total,
      subtotal:o.subtotal, discount:o.discount, tax_fee:o.taxTotal||0, pm:o.pm,
      payment_status:o.paymentStatus, order_status:o.orderStatus, delivery_status:o.deliveryStatus,
      delivery_name:o.deliveryName||"", delivery_phone:o.deliveryPhone||"", delivery_city:o.deliveryCity||"",
      delivery_address:o.deliveryAddress||"", delivery_province:o.deliveryProvince||"",
      delivery_postal:o.deliveryPostal||"", delivery_note:o.deliveryNote||"",
      pay_mode:o.payMode||"advance", advance_percent:o.advancePercent||0, advance_amount:o.advanceAmount||0,
      due_on_delivery:o.dueOnDelivery||0, advance_status:o.advanceStatus||"", advance_ref:o.advanceRef||"",
      eta_days:o.etaDays||0, eta_date:o.etaDate||null, confirmed_at:o.confirmedAt||null,
      status_note:o.statusNote||"", created_at:o.placedAt||new Date().toISOString()};
    sbUpsert("nukto_orders",[row]);
  }catch(e){}
}
/* ---------- ORDER PAGE (customer) — PENDING / CONFIRMED / countdown ---------- */
function confirmation(id){
  const o=orders.find(x=>x.id===id);
  if(!o) return "<div class='wrap'><div class='empty'><div class='e'>🧾</div><p>Order not found.</p><a class='btn btn-emerald' href='#products'>Shop Now</a></div></div>";
  const isCod=o.pm==="cod";
  const pct=o.advancePercent||codAdvancePct();
  const waAdvance=encodeURIComponent("Assalam-o-Alaikum! Order "+o.id+" — main "+pct+"% advance (Rs. "+fmt2(o.advanceAmount||0)+") bhej raha hoon. Please CONFIRM kar dein. Shukriya!");
  return `<div class="wrap"><div class="auth-card" style="text-align:center;max-width:720px">
    <div style="font-size:58px">${isCod?"🚚":"🎉"}</div>
    <h2>${isCod?"Order booked — PENDING":"Order placed!"}</h2>
    <p class="sub">${isCod?"Advance payment milte hi admin confirm karega":"Thank you for shopping with "+esc(settings.storeName)}</p>
    <div style="display:flex;justify-content:center;margin:10px 0 4px">${stateChip(o)}</div>
    ${flowHTML(o)}
    ${etaBoxHTML(o)}
    <div class="panel" style="text-align:left">
      <div class="summary-line"><span>Order ID</span><b>${esc(o.id)}</b></div>
      <div class="summary-line"><span>Total</span><b>${fmt2(o.total)}</b></div>
      <div class="summary-line"><span>Payment</span><span class="pill ${o.pm==="wallet"?"ok":isCod?"pend":"pend"}">${o.pm==="wallet"?"Paid via "+esc(WALLET_NAME):isCod?"Cash on Delivery · "+pct+"% advance":"Advance payment · verification pending"}</span></div>
      ${isCod?`<div class="summary-line"><span>Advance (${pct}%)</span><b style="color:#8A5A06">${fmt2(o.advanceAmount||0)} — ${esc(o.advanceStatus==="paid"?"PAID ✓":o.advanceStatus==="claimed"?"submitted, admin verify karega":"UNPAID")}</b></div>
      <div class="summary-line"><span>Cash on delivery</span><b>${fmt2(o.dueOnDelivery||0)}</b></div>`:""}
      <div class="summary-line"><span>Delivery</span><b class="muted">${esc(o.deliveryZone||zoneLabelFor(o.deliveryCity,o.deliveryProvince))} — ${fmt(o.deliveryFee||0)}</b></div>
      <div class="summary-line"><span>Name</span><b>${esc(o.deliveryName||(user?user.fullName:""))}</b></div>
      <div class="summary-line"><span>Phone</span><b>${esc(prettyPhone(o.deliveryPhone)||"—")}</b></div>
      <div class="summary-line"><span>Email</span><b>${esc(o.userEmail||"—")}</b></div>
      <div class="summary-line"><span>Address</span><b>${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}${o.deliveryProvince?", "+esc(o.deliveryProvince):""}</b></div>
      <div class="summary-line"><span>Items</span><b>${(o.items||[]).map(i=>i.qty+"× "+esc(decodeHTML(String(i.name||(prod(i.id)||{}).name||"Item")).slice(0,34))).join(", ")}</b></div>
    </div>
    ${isCod&&o.advanceStatus!=="paid"?`<div class="cod-rule" style="text-align:left;margin-top:14px">
      <span class="big">⏳ Ab ${pct}% advance bhejein — Rs. ${fmt2(o.advanceAmount||0)}</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <span class="pill info">easypaisa: ${esc(settings.easypaisa)}</span>
        <span class="pill info">JazzCash: ${esc(settings.jazzcash)}</span>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-outline" style="margin:0" onclick="copyPay('${esc(settings.easypaisa)}',${Number(o.advanceAmount||0)})">📋 Copy details</button>
        <a class="btn btn-gold" style="margin:0" target="_blank" rel="noopener" href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}?text=${waAdvance}">💬 Advance WhatsApp karein</a>
      </div>
      <div style="margin-top:8px;font-size:12.5px"><b>Without advance — no confirmation.</b> Return ki surat mein delivery charges hamare par aate hain, isi liye ${pct}% advance zaroori hai.</div>
    </div>`:""}
    <p class="muted" style="margin-top:12px">Status updates yahan aur <b>My Orders</b> par milte rahenge — PENDING → CONFIRMED → ON THE WAY → ORDER RECEIVED. <span class="urdu">شکریہ!</span></p>
    <div style="display:flex;gap:10px;margin-top:6px">
      <a href="#orders" class="btn btn-emerald" style="flex:1;justify-content:center">📦 My Orders</a>
      <a href="#tracking:${esc(o.id)}" class="btn btn-outline" style="flex:1;justify-content:center">🛰️ Track</a>
    </div>
    <a href="#products" class="btn btn-outline" style="width:100%;justify-content:center;margin-top:8px">🛍️ Keep shopping — feed kabhi khatam nahi hoti</a>
  </div></div>`;
}
function openModal(html){ $id("modal-card").innerHTML=html; $id("modal").classList.add("show"); }
function closeModal(){ $id("modal").classList.remove("show"); }
$id("modal").addEventListener("click",e=>{ if(e.target===e.currentTarget) closeModal(); });

/* ---------- auth ---------- */
function login(){ return authForm("Login","login",false,"Welcome back!"); }
function signup(){ return authForm("Create Account","signup",true,"Join thousands of happy shoppers"); }
function authForm(title,kind,isSign,sub){
  return `<div class="wrap"><div class="auth-card"><h2>${title}</h2><p class="sub">${sub}</p>
    ${kind==="signup"?`
      <div class="field"><label class="label">Full Name *</label><input class="input" id="f_full" autocomplete="name" placeholder="e.g. Ali Raza"></div>
      <div class="field"><label class="label">Email *</label><input class="input" type="email" id="f_email" autocomplete="email" placeholder="you@example.com"></div>
      <div class="field"><label class="label">Phone Number *</label><input class="input" type="tel" id="f_phone" inputmode="numeric" autocomplete="tel" placeholder="03XXXXXXXXX" maxlength="14"></div>
      <div class="field"><label class="label">Password *</label><div style="position:relative"><input class="input" type="password" id="f_pass"><button onclick="tp('f_pass')" style="position:absolute;right:12px;top:12px;border:0;background:none;font-size:17px">👁</button></div></div>
      <div class="field"><label class="label">Confirm Password *</label><input class="input" type="password" id="f_pass2"></div>
      <div class="field"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="f_terms"> <span>I agree to the <a class="link" href="#terms">Terms &amp; Conditions</a></span></label></div>
    `:`
      <div class="field"><label class="label">Email or Username</label><input class="input" id="f_user"></div>
      <div class="field"><label class="label">Password</label><div style="position:relative"><input class="input" type="password" id="f_pass"><button onclick="tp('f_pass')" style="position:absolute;right:12px;top:12px;border:0;background:none;font-size:17px">👁</button></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><label><input type="checkbox"> Remember me</label><a class="link" href="#" onclick="forgotPass();return false">Forgot Password?</a></div>
    `}
    <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="${kind==="login"?"doLogin()":"doSignup()"}">${kind==="login"?"Login":title}</button>
    <p class="muted" style="text-align:center;margin:16px 0 0">${kind==="login"?'New here? <a class="link" href="#signup">Create an account</a>':'Already have an account? <a class="link" href="#login">Login</a>'}</p>
  </div></div>`;
}
function tp(id){ const i=$id(id); i.type=i.type==="password"?"text":"password"; }
/* ---------- phone numbers ----------
   Accepts 03XXXXXXXXX / +92 3XX XXXXXXX / 923XXXXXXXXX / 0092 3XX… and stores ONE format:
   03XXXXXXXXX. Anything else (landline, short number, 9 digits, letters) is rejected with
   a clear message instead of being saved and blowing up later at checkout/courier. */
function normalizePhone(v){
  let d = String(v==null?"":v).replace(/[^\d+]/g,"");
  if(d.startsWith("00")) d = d.slice(2);
  if(d.startsWith("+")) d = d.slice(1);
  if(d.startsWith("92") && d.length===12) d = "0"+d.slice(2);
  return d;
}
function isValidPhone(v){ return /^03\d{9}$/.test(normalizePhone(v)); }
function prettyPhone(v){ const d=normalizePhone(v); return /^03\d{9}$/.test(d) ? d.slice(0,4)+" "+d.slice(4) : String(v==null?"":v); }
function isValidEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||"").trim()); }
function uniqueUsername(email, fullName){
  let base = String(email||"").split("@")[0].toLowerCase().replace(/[^a-z0-9._]/g,"") ||
             String(fullName||"user").toLowerCase().replace(/[^a-z0-9]/g,"") || "user";
  if(base.length<3) base = base+"user";
  let u = base, n = 1;
  while(users.some(x=> x.username && x.username.toLowerCase()===u.toLowerCase())){ n++; u = base+n; }
  return u;
}
function hashPw(s){ let h=5381; for(let i=0;i<s.length;i++){ h=((h<<5)+h)+s.charCodeAt(i); h|=0; } return "h"+(h>>>0).toString(36)+"_"+s.length; }
/* --- secure admin credential (SHA-256 hash — password kabhi source mein nahi) --- */
/* ---------- ADMIN CREDENTIALS ----------
   Two admin logins exist (owner + the second admin the owner asked for).
   SECURITY: only SHA-256 hashes ship in this bundle — the plaintext words are NOT in the
   repo, not in a comment, and not rendered anywhere in the UI. The same two rows are
   mirrored into Supabase `nukto_admin_users` (RLS: service-role only, no anon read/write),
   so the roster lives safely in the database and the `admin-auth` Edge Function can verify
   a login server-side (with per-IP rate limiting) whenever the site is online.
   To rotate a password, hash the new one and replace the value below / in Supabase:
     node -e "console.log(require('crypto').createHash('sha256').update(process.argv[1]).digest('hex'))" 'NEW-PASS' */
const ADMIN_USER = "Admin";
const ADMIN_HASH = "42065179a605734438267e630d871655eee6bf86d2df5e0c95ca253ea83807da";   // SHA-256 of the owner password
/* Second admin — full admin access (no team management). */
const BUILTIN_TEAM = [
  { id:"tm-builtin-avinash", name:"Avinash",
    pass:"6fe6ad2456b798954674866bc31606071347ae599975b65f7fba7ab108dfe16f",              // SHA-256 of the second admin password
    role:"admin", pin:"", builtin:true, created:"2026-10-28" }
];
function allTeamMembers(){
  const extra = (team||[]).filter(m=>m && !BUILTIN_TEAM.some(b=>String(b.name).toLowerCase()===String(m.name||"").toLowerCase()));
  return BUILTIN_TEAM.concat(extra);
}
// pure-JS SHA-256 (known-correct impl, works offline + file:// too)
function sha256(ascii) {
  function rightRotate(v,a){return (v>>>a)|(v<<(32-a));}
  var mathPow=Math.pow, maxWord=mathPow(2,32), lengthProperty='length';
  var i,j,result='',words=[],asciiBitLength=ascii[lengthProperty]*8;
  var hash=sha256.h=sha256.h||[], k=sha256.k=sha256.k||[];
  var primeCounter=k[lengthProperty], isComposite={};
  for(var candidate=2; primeCounter<64; candidate++){
    if(!isComposite[candidate]){
      for(i=0;i<313;i+=candidate) isComposite[i]=candidate;
      hash[primeCounter]=(mathPow(candidate,.5)*maxWord)|0;
      k[primeCounter++]=(mathPow(candidate,1/3)*maxWord)|0;
    }
  }
  ascii+='\x80';
  while(ascii[lengthProperty]%64-56) ascii+='\x00';
  for(i=0;i<ascii[lengthProperty];i++){
    j=ascii.charCodeAt(i);
    if(j>>8) return 'f'; // non-ASCII not expected for our password
    words[i>>2]|=j<<((3-i)%4)*8;
  }
  words[words[lengthProperty]]=((asciiBitLength/maxWord)|0);
  words[words[lengthProperty]]=(asciiBitLength);
  for(j=0;j<words[lengthProperty];){
    var w=words.slice(j,j+=16), oldHash=hash;
    hash=hash.slice(0,8);
    for(i=0;i<64;i++){
      var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];
      var temp1=hash[7]+(rightRotate(e,6)^rightRotate(e,11)^rightRotate(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]
        +(w[i]=(i<16)?w[i]:(w[i-16]+(rightRotate(w15,7)^rightRotate(w15,18)^(w15>>>3))+w[i-7]+(rightRotate(w2,17)^rightRotate(w2,19)^(w2>>>10)))|0);
      var temp2=(rightRotate(a,2)^rightRotate(a,13)^rightRotate(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
      hash=[(temp1+temp2)|0].concat(hash);
      hash[4]=(hash[4]+temp1)|0;
    }
    for(i=0;i<8;i++) hash[i]=(hash[i]+oldHash[i])|0;
  }
  for(i=0;i<8;i++) for(j=3;j+1;j--){
    var b=(hash[i]>>(j*8))&255;
    result+=((b<16)?0:'')+b.toString(16);
  }
  return result;
}
function doLogin(){
  const u=$id("f_user").value.trim(); const p=$id("f_pass").value;
  if(!u||!p){ toast("Enter email/username and password"); return; }
  let lf=store.get("nukto.loginGuard",{n:0,until:0});
  if(lf.until>Date.now()){ toast("Too many wrong tries \u2014 wait "+Math.ceil((lf.until-Date.now())/1000)+"s"); return; }
  const phoneTry = normalizePhone(u);
  const found=users.find(x=> (x.username===u || (x.email&&x.email.toLowerCase()===u.toLowerCase()) || (phoneTry && normalizePhone(x.phone)===phoneTry)));
  if(!found){ toast("No account found for that email/username \u274c"); return; }
  if(found.status==="blocked"){ toast("This account is blocked \u2014 contact support \u274c"); return; }
  if(found.passwordHash!==hashPw(p)){ lf.n=(lf.n||0)+1; lf.until=(lf.n>=5)?Date.now()+30000:0; store.set("nukto.loginGuard",lf); toast("Wrong password \u2014 try again \u274c"+(lf.until?" \u2014 locked 30s":"")); return; }
  lf={n:0,until:0}; store.set("nukto.loginGuard",lf);
  user={id:found.id, fullName:found.fullName, username:found.username, email:found.email||"", phone:normalizePhone(found.phone), walletBalance:found.walletBalance||0, joined:found.date||""};
  reconcileWallet();
  saveAll(); renderHeader(); render(); pushCloud(false);
  toast("Welcome back, "+user.fullName+" \ud83d\udc4b");
  if((location.hash||"#").replace("#","").split(":")[0]==="login") location.hash="products";
}
function doSignup(){
  const fn=$id("f_full").value.trim(), em=$id("f_email").value.trim(), ph=$id("f_phone").value.trim(),
        pw=$id("f_pass").value, pw2=$id("f_pass2").value, terms=$id("f_terms").checked;
  if(!fn||!em||!ph||!pw||!pw2){ toast("Please fill all required fields"); return; }
  if(fn.length<3){ toast("Please enter your full name"); return; }
  if(!isValidEmail(em)){ toast("Email address is not correct \u274c (e.g. you@example.com)"); return; }
  if(!isValidPhone(ph)){ toast("Phone number is not correct \u274c \u2014 03XXXXXXXXX (11 digits, starts with 03)"); return; }
  if(users.some(x=> normalizePhone(x.phone)===normalizePhone(ph))){ toast("This phone number is already registered \u2014 please login"); return; }
  if(terms!==true){ toast("You must accept Terms & Conditions"); return; }
  if(pw.length<8){ toast("Password must be at least 8 characters"); return; }
  if(pw!==pw2){ toast("Passwords do not match"); return; }
  if(users.some(x=> x.email && x.email.toLowerCase()===em.toLowerCase())){ toast("This email is already registered \u2014 please login"); return; }
  const phone = normalizePhone(ph);
  const username = uniqueUsername(em, fn);
  const today = new Date().toISOString().slice(0,10);
  user={id:"U-"+Date.now().toString(36).toUpperCase().slice(-6), fullName:fn, username, email:em, phone, walletBalance:0, joined:today};
  users.unshift({id:user.id,fullName:fn,username,email:em,phone,walletBalance:0,passwordHash:hashPw(pw),status:"active",date:today});
  saveAll(); renderHeader(); render(); pushCloud(false);
  toast("Account created! \ud83c\udf89 Welcome, "+fn.split(" ")[0]);
  location.hash="products";
}

/* ---------- account ---------- */
function account(){
  if(!user) return login();
  return `<div class="wrap"><h1>My Account</h1>
    <div class="stats" style="margin-top:16px">
      <div class="stat"><div class="l">Wallet Balance</div><div class="v">${fmt2(user.walletBalance)}</div></div>
      <div class="stat"><div class="l">Total Orders</div><div class="v">${orders.filter(o=>o.userId===user.id).length}</div></div>
      <div class="stat"><div class="l">Wishlist</div><div class="v">${wishlist.length}</div></div>
      <div class="stat"><div class="l">Coins Value</div><div class="v" style="font-size:16px;color:var(--emerald-d)">PKR</div></div>
    </div>
    <div class="two" style="margin-top:20px">
      <div class="panel"><h3>Profile</h3>
        <div class="summary-line"><span>Name</span><b>${esc(user.fullName)}</b></div>
        <div class="summary-line"><span>Username</span><b>${esc(user.username)}</b></div>
        <div class="summary-line"><span>Email</span><b>${esc(user.email||"—")}</b></div>
        <div class="summary-line"><span>Phone</span><b>${esc(prettyPhone(user.phone))}</b></div>
        <div class="summary-line"><span>Member since</span><b>${esc(user.joined||"—")}</b></div>
        <a href="#settings" class="btn btn-outline" style="margin-top:12px">⚙️ Edit Profile</a>
      </div>
      <div class="panel"><h3>My Orders &amp; Support</h3>
        <a href="#orders" class="btn btn-outline" style="width:100%;justify-content:center;margin-bottom:10px">📦 My Orders</a>
        <a href="#tracking" class="btn btn-outline" style="width:100%;justify-content:center;margin-bottom:10px">🛰️ Track My Order</a>
        <a href="#complaint" class="btn btn-outline" style="width:100%;justify-content:center;margin-bottom:10px">⚠️ Log a Complaint</a>
        <a href="#returns" class="btn btn-outline" style="width:100%;justify-content:center;margin-bottom:10px">↩️ My Returns</a>
        <a href="#support" class="btn btn-outline" style="width:100%;justify-content:center;margin-bottom:10px">💬 Help &amp; Support (email)</a>
        <a href="#wallet" class="btn btn-emerald" style="width:100%;justify-content:center;margin-bottom:10px">👛 Open Wallet</a>
        <a href="#wishlist" class="btn btn-outline" style="width:100%;justify-content:center">❤️ Wishlist (${wishlist.length})</a>
      </div>
    </div></div>`;
}
/* ---------- MY ORDERS (only the signed-in customer's own orders) ---------- */
// An order belongs to me when it was placed by my user id, OR with my phone, OR my email.
// (Orders placed before an account existed used to disappear from this page entirely.)
function isMyOrder(o){
  if(!user) return false;
  if(o.userId && o.userId===user.id) return true;
  const ph = normalizePhone(user.phone);
  if(ph && o.deliveryPhone && normalizePhone(o.deliveryPhone)===ph) return true;
  if(user.email && o.userEmail && String(o.userEmail).toLowerCase()===user.email.toLowerCase()) return true;
  return false;
}
const myOrders = () => orders.filter(isMyOrder);
function ordersView(){
  if(!user) return login();
  const mine = myOrders().slice().sort((a,b)=> String(b.date||"").localeCompare(String(a.date||"")));
  return `<div class="wrap"><h1>My Orders <span class="muted" style="font-size:15px">(${mine.length})</span></h1>
    <div class="notice info" style="margin-top:10px">Har order ka <b>live status</b> yahan hai: <b>PENDING → CONFIRMED → ON THE WAY → ORDER RECEIVED</b>.
      COD orders par <b>${codAdvancePct()}% advance</b> milne ke baad hi CONFIRMED hota hai, phir admin ke set kiye hue <b>delivery days</b> ka countdown chalta hai
      (5 → 4 → 3 …). Masla hone par <b>DELAY</b>, <b>ERROR</b> ya <b>ORDER KHARAB THA</b> dikhai deta hai.</div>
    ${myNotifs().length?`<div class="panel" style="margin-top:12px"><h3 style="margin-top:0">🔔 Order Updates</h3>${myNotifs().slice(0,8).map(n=>`<div class="summary-line"><span>${esc(n.msg)}</span><b class="muted" style="font-size:11px">${esc((n.date||"").slice(5,16).replace("T"," "))}</b></div>`).join("")}</div>`:""}
    ${mine.length?`<div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">
    ${mine.map(o=>{const items=(o.items||[]);const isCod=o.pm==="cod";const pct=o.advancePercent||codAdvancePct();return `
    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div><b>${esc(o.id)}</b> <span class="muted" style="font-size:12px">· ${esc(o.date||"")}</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${stateChip(o)}
          <span class="pill ${o.paymentStatus==="verified"?"ok":"pend"}">${o.pm==="wallet"?esc(WALLET_NAME)+" paid ✓":isCod?"COD · "+pct+"% advance ("+fmt2(o.advanceAmount||0)+")":(o.paymentStatus==="verified"?"payment verified":"payment "+esc(o.paymentStatus||"pending"))}</span>
        </div>
      </div>
      ${flowHTML(o)}
      ${etaBoxHTML(o)}
      ${isCod?`<div class="summary-line"><span>Advance (${pct}%)</span><b style="color:${o.advanceStatus==="paid"?"#0E6B34":"#8A5A06"}">${fmt2(o.advanceAmount||0)} — ${esc(o.advanceStatus==="paid"?"PAID ✓":o.advanceStatus==="claimed"?"submitted — admin verify karega":"UNPAID ⏳")}</b></div>
        <div class="summary-line"><span>Cash on delivery</span><b>${fmt2(o.dueOnDelivery||0)}</b></div>
        ${o.advanceStatus!=="paid"?`<div class="notice warn"><b>${pct}% advance bhejein — warna order confirm nahi hoga.</b>
          easypaisa / JazzCash: <b>${esc(settings.easypaisa)}</b> · <a class="link" target="_blank" rel="noopener" href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}?text=${encodeURIComponent("Assalam-o-Alaikum! Order "+o.id+" ka "+pct+"% advance (Rs. "+fmt2(o.advanceAmount||0)+") bhej raha hoon — CONFIRM kar dein.")}">WhatsApp par bhejein 💬</a></div>`:""}`:""}
      <table><tr><th>Item</th><th>Qty</th><th style="text-align:right">Amount</th></tr>${items.map(it=>{const p=prod(it.id);const unit=it.price?it.price:(p?p.price:0);return `<tr><td class="line-clamp2">${esc(decodeHTML(String(it.name||(p?p.name:"Item"))))}${it.v?` <span class="muted" style="font-weight:600">· ${esc(it.v)}</span>`:""}</td><td>${it.qty}</td><td style="text-align:right">${fmt(unit*it.qty)}</td></tr>`;}).join("")}</table>
      <div class="summary-line"><span>Delivery To</span><b class="muted">${esc(o.deliveryName||"—")} · ${esc(prettyPhone(o.deliveryPhone))} · ${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}${o.deliveryProvince?", "+esc(o.deliveryProvince):""}</b></div>
      <div class="summary-line"><span>Delivery charge</span><b class="muted">${esc(o.deliveryZone||zoneLabelFor(o.deliveryCity,o.deliveryProvince))} — ${fmt(o.deliveryFee||0)}</b></div>
      ${o.tracking?`<div class="summary-line"><span>Courier Tracking</span><b class="muted">${esc(o.courier||"Courier")} — ${esc(o.tracking)}</b></div>`:""}
      <div class="summary-line total"><span>Total</span><span>${fmt2(o.total)}</span></div>
      <div class="form-row" style="margin-top:12px;flex-wrap:wrap">
        <a class="btn btn-outline" style="margin:0" href="#tracking:${esc(o.id)}">🛰️ Track</a>
        <a class="btn btn-outline" style="margin:0" href="#complaint" onclick="setTimeout(()=>{const f=document.getElementById('cmp_order');if(f)f.value='${esc(o.id)}';},60)">⚠️ Complaint</a>
        <button class="btn btn-outline" style="margin:0" onclick="requestReturn('${esc(o.id)}')">↩️ Return</button>
        <a class="btn btn-outline" style="margin:0" href="${waLink(o,'Salaam! Order '+o.id+' ke baare mein baat karni thi. — '+settings.storeName)}" target="_blank" rel="noopener">💬 WhatsApp</a>
      </div>
    </div>`;}).join("")}
    </div>`:`<div class="panel empty"><div class="e">📦</div><p>You have no orders yet.</p><a href="#products" class="btn btn-emerald">Shop Now</a></div>`}
    ${endlessBarHTML()}
  </div>`;
}
function requestReturn(oid){ openModal(`<h3>↩️ Request Return / Refund</h3><p class="muted">Order <b>${oid}</b></p><div class="field"><label class="label">Reason</label><textarea class="textarea" id="ret_reason"></textarea></div><div class="notice info">Refund to your MK Wallet within 2–3 business days.</div><button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="submitReturn('${oid}')">Submit Return Request</button>`); }
function submitReturn(oid){ const reason=$id("ret_reason").value.trim(); if(!reason){toast("Enter a reason");return;} const o=orders.find(x=>x.id===oid); if(!o){toast("Order not found");return;} if(returns.some(r=>r.orderId===oid && r.status==="pending")){toast("A return request for this order is already pending");closeModal();return;} returns.unshift({id:"RTN-"+Date.now().toString(36).toUpperCase().slice(-5),orderId:oid,userId:user.id,userName:user.fullName,userEmail:user.email||"",amount:o.total,reason,status:"pending",date:new Date().toISOString().slice(0,10)}); saveAll(); pushCloud(false); closeModal(); render(); toast("Return request submitted ↩️"); }
// Refund goes to the CUSTOMER who owns the return — never to whoever is signed in.
// (It used to do `if(pu && r.userId===pu.id) pu.walletBalance += …`, i.e. only credited the
//  admin's own wallet when the admin happened to be the customer, so customers never got paid.)
function approveReturn(id){
  const r=returns.find(x=>x.id===id); if(!r) return;
  if(r.status==="approved"){ toast("Already approved"); return; }
  r.status="approved"; r.approvedOn=new Date().toISOString().slice(0,10);
  const owner=users.find(x=>x.id===r.userId);
  txns.unshift({id:"T-"+Date.now().toString(36).toUpperCase().slice(-6), type:"refund", amount:r.amount,
    method:"wallet", status:"approved", date:new Date().toISOString().slice(0,10), ref:r.orderId,
    userId:r.userId, userName:r.userName||(owner?owner.fullName:""), userEmail:r.userEmail||(owner?owner.email:"")});
  reconcileUserBalance(r.userId);
  saveAll(); pushCloud(false); render();
  toast("Refund of "+fmt2(r.amount)+" credited to "+(r.userName||"customer")+" ↩️");
}
// Recompute one user's wallet from their approved transactions and write it back to the record.
function reconcileUserBalance(uid){
  if(!uid) return;
  let bal=0;
  txns.forEach(t=>{
    if(t.userId!==uid || t.status!=="approved") return;
    if(t.type==="deposit") bal+=t.amount;
    else if(t.type==="purchase") bal-=t.amount;
    else if(t.type==="refund") bal+=t.amount;
  });
  bal=Math.max(0, round2(bal));
  const rec=users.find(x=>x.id===uid); if(rec) rec.walletBalance=bal;
  if(user && user.id===uid) user.walletBalance=bal;
  return bal;
}
function rejectReturn(id){ const r=returns.find(x=>x.id===id); if(r)r.status="rejected"; saveAll(); render(); toast("Return rejected"); }
/* ---------- tracking (order delivery progress) ---------- */
function trackingView(id){
  const all=id?orders.filter(o=>o.id===id):(user?orders.filter(isMyOrder):[]);
  if(!all.length) return `<div class="wrap"><div class="empty"><div class="e">🛰️</div><h2>No order to track</h2><a href="#orders" class="btn btn-emerald" style="margin-top:10px">View My Orders</a></div></div>`;
  return `<div class="wrap"><h1>Track My Order 🛰️</h1>
    <div class="notice info" style="margin-top:10px">Live timeline: <b>PENDING → CONFIRMED → ON THE WAY → ORDER RECEIVED</b>.
      Admin ke set kiye hue delivery days roz kam hote jaate hain; ETA nikal jaye to order khud <b>DELAY</b> par chala jata hai.</div>
    <div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">
    ${all.map(o=>{const isCod=o.pm==="cod";const pct=o.advancePercent||codAdvancePct();return `
    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><b>${esc(o.id)}</b>${stateChip(o)}</div>
      ${flowHTML(o)}
      ${etaBoxHTML(o)}
      <div class="summary-line"><span>Payment</span><b>${isCod?`COD · ${pct}% advance ${fmt2(o.advanceAmount||0)} (${esc(o.advanceStatus||"unpaid")}) · baqi ${fmt2(o.dueOnDelivery||0)} delivery par`:(o.pm==="wallet"?esc(WALLET_NAME)+" paid":esc(o.pm)+" — "+esc(o.paymentStatus||"pending"))}</b></div>
      <div class="summary-line"><span>Delivery To</span><b class="muted">${esc(o.deliveryName||"—")} · ${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}${o.deliveryProvince?", "+esc(o.deliveryProvince):""}</b></div>
      <div class="summary-line"><span>Courier / zone</span><b class="muted">${esc(o.deliveryZone||zoneLabelFor(o.deliveryCity,o.deliveryProvince))}${o.courier?" · "+esc(o.courier):""}${o.tracking?" · "+esc(o.tracking):""}</b></div>
      <div class="summary-line total"><span>Total</span><span>${fmt2(o.total)}</span></div>
      <div class="form-row" style="margin-top:10px">
        <a class="btn btn-outline" style="margin:0" href="#orders">📦 All orders</a>
        <a class="btn btn-outline" style="margin:0" href="${waLink(o,'Salaam! Order '+o.id+' ki delivery status poochhni thi. — '+settings.storeName)}" target="_blank" rel="noopener">💬 Ask on WhatsApp</a>
      </div>
    </div>`;}).join("")}
  </div></div>`;
}
/* ---------- complaint form ---------- */
function complaint(){
  if(!user) return login();
  return `<div class="wrap"><div class="auth-card" style="max-width:560px"><h2>⚠️ Log a Complaint</h2><p class="sub">Masla/review batayein — team email par reply karegi.</p>
    <div class="field"><label class="label">Order ID (optional)</label><input class="input" id="cmp_order" placeholder="e.g. ORD-1234"></div>
    <div class="field"><label class="label">Subject *</label><input class="input" id="cmp_subject" placeholder="e.g. Late delivery / wrong item"></div>
    <div class="field"><label class="label">Details *</label><textarea class="textarea" id="cmp_msg" placeholder="Apna masla detail mein likhein"></textarea></div>
    <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="submitComplaint()">Submit Complaint</button>
    <p class="muted" style="font-size:12px;margin-top:10px">Reply ${esc(settings.supportEmail)} par aaegi, ya call ${esc(settings.phone)}.</p>
  </div></div>`;
}
function submitComplaint(){
  const subject=$id("cmp_subject").value.trim(), msg=$id("cmp_msg").value.trim();
  if(!subject||!msg){ toast("Subject aur details likhein"); return; }
  complaints.unshift({id:"CMP-"+Math.floor(1000+Math.random()*9000),orderId:$id("cmp_order").value.trim(),subject,msg,userId:user.id,userName:user.fullName,userEmail:user.username,status:"open",date:new Date().toISOString().slice(0,10)});
  saveAll(); render(); toast("Complaint submitted — team reply karegi ⚠️");
}
/* ---------- my returns ---------- */
function returnsView(){
  if(!user) return login();
  const mine=returns.filter(r=>r.userId===user.id);
  return `<div class="wrap"><h1>My Returns ↩️</h1>
    ${mine.length?`<div class="panel" style="margin-top:16px;overflow:auto"><table><tr><th>Return</th><th>Order</th><th>Amount</th><th>Reason</th><th>Status</th><th>Date</th></tr>${mine.map(r=>`<tr><td>${r.id}</td><td>${r.orderId}</td><td>${fmt2(r.amount)}</td><td>${esc(r.reason)}</td><td><span class="pill ${r.status==="approved"?"ok":r.status==="rejected"?"bad":"pend"}">${r.status}</span></td><td>${r.date}</td></tr>`).join("")}</table></div>`:`<div class="panel empty"><div class="e">↩️</div><p>No return requests.</p><a href="#orders" class="btn btn-emerald">Go to My Orders</a></div>`}
  </div>`;
}
function toggleUserStatus(id){ const u=users.find(x=>x.id===id); if(!u) return; u.status=u.status==="blocked"?"active":"blocked"; if(user && user.id===id && u.status==="blocked") user=null; saveAll(); render(); toast("User "+(u.status==="blocked"?"blocked":"unblocked")); }
function wishlistView(){ const list=wishlist.map(prod).filter(Boolean); return `<div class="wrap"><h1>Wishlist ❤️</h1>${list.length?`<div class="pgrid" style="margin-top:16px">${list.map(card).join("")}</div>`:"<div class='empty'>No saved items.</div>"}</div>`; }
function settings2(){
  return `<div class="wrap" style="max-width:820px"><h1>Settings</h1><div class="panel" style="margin:16px 0"><h2>Contact &amp; Shop Policies</h2>${shopInfoNav()}</div></div>${user?profileSettings():`<div class="wrap" style="max-width:820px"><div class="panel"><h2>Profile Settings</h2><p class="muted">Sign in to update your account details. Contact details and shop policies are available without signing in.</p><a class="btn btn-outline" href="#login">Login</a></div></div>`}`;
}
function profileSettings(){ if(!user) return login(); return `<div class="wrap"><div class="auth-card"><h2>Profile Settings</h2><p class="sub">Update your account details</p>
  <div class="field"><label class="label">Full Name</label><input class="input" id="s_name" value="${esc(user.fullName)}"></div>
  <div class="field"><label class="label">Email</label><input class="input" type="email" id="s_email" value="${esc(user.email||"")}"></div>
  <div class="field"><label class="label">Phone Number <span class="muted">(03XXXXXXXXX)</span></label><input class="input" type="tel" inputmode="numeric" id="s_phone" value="${esc(user.phone)}" maxlength="14"></div>
  <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="saveSettings2()">Save Changes</button>
  
  <div style="margin-top:16px;padding:12px;background:var(--bg);border-radius:12px;font-size:13px;color:var(--ink2)">💡 Store settings (delivery charge, payment accounts) are managed in the <b>Admin → Settings</b>.</div>
  </div></div>`; }
function saveSettings2(){
  const nm=$id("s_name").value.trim(), em=$id("s_email").value.trim(), ph=$id("s_phone").value.trim();
  if(!nm || nm.length<3){ toast("Please enter your full name"); return; }
  if(em && !isValidEmail(em)){ toast("Email address is not correct ❌"); return; }
  if(!isValidPhone(ph)){ toast("Phone number is not correct ❌ — 03XXXXXXXXX (11 digits, starts with 03)"); return; }
  const dup=users.find(x=> x.id!==user.id && normalizePhone(x.phone)===normalizePhone(ph));
  if(dup){ toast("This phone number is already used by another account"); return; }
  user.fullName=nm; user.email=em; user.phone=normalizePhone(ph);
  const rec=users.find(x=>x.id===user.id);
  if(rec){ rec.fullName=nm; rec.email=em; rec.phone=user.phone; }
  saveAll(); renderHeader(); render(); pushCloud(false); toast("Settings saved ✅");
}

/* ---------- wallet ---------- */
/* ---------- wallet ---------- */
// A customer must only ever see THEIR OWN transactions. The old page mapped the global
// `txns` array, so a brand-new account showed rows like "2026-08-20 deposit approved
// EP-88123 +Rs. 500" that belonged to demo data created before the account existed.
function myTxns(){
  if(!user) return [];
  const joined = user.joined || "";
  return txns.filter(t=>{
    if(t.userId) return t.userId===user.id;
    // legacy rows without a userId: keep only if the recorded name/email/phone is mine
    const mine = (t.userName && user.fullName && t.userName===user.fullName) ||
                 (t.userEmail && user.email && String(t.userEmail).toLowerCase()===user.email.toLowerCase());
    if(!mine) return false;
    if(joined && t.date && t.date < joined) return false; // nothing predating the account
    return true;
  }).slice().sort((a,b)=> String(b.date||"").localeCompare(String(a.date||"")));
}
function wallet(){ if(!user) return login();
  const mine = myTxns();
  const bal = user.walletBalance||0;
  return `<div class="wrap"><h1>${esc(WALLET_NAME)} 👛</h1>
    <div class="two" style="margin-top:16px">
      <div>
        <div class="promo" style="background:var(--grad-brand)">
          <div><div style="font-size:13px;opacity:.9">Available Balance</div><div style="font-size:38px;font-weight:800">🪙 ${bal.toLocaleString()}</div><div>= <b>Rs. ${bal.toLocaleString()}</b></div><div class="urdu" style="color:#C6D4EE;margin-top:6px">1 کوائن = 1 روپیہ</div></div>
          <div style="display:flex;gap:10px;flex-direction:column"><button class="btn btn-primary" onclick="openDeposit()">💳 Top Up</button></div>
        </div>
        <div class="notice info" style="margin-top:16px"><b>1 MK Coin = 1 PKR</b><br>
          <b>Top-up kaise karein:</b> ① EasyPaisa / JazzCash par amount bhejein · ② apna <b>Transaction ID (TID)</b> note karein · ③ <b>Top Up</b> dabakar amount + TID + screenshot submit karein · ④ team verify karke balance add kar deti hai (usually 15–30 min).
          <br><span class="muted">Withdrawal ki sahulat nahi hai — balance sirf shopping ke liye hai.</span></div>
      </div>
      <div class="panel"><h3>My Transaction History <span class="muted" style="font-size:12px">(${mine.length})</span></h3>
        ${mine.length?`<div style="overflow:auto"><table><tr><th>Date</th><th>Type</th><th>Status</th><th>Ref</th><th style="text-align:right">Amount</th></tr>${mine.map(t=>`<tr><td>${esc(t.date||"—")}</td><td>${esc(t.type)}</td><td><span class="pill ${t.status==="approved"?"ok":t.status==="rejected"?"bad":"pend"}">${esc(t.status)}</span></td><td class="muted">${esc(t.ref||"—")}</td><td style="text-align:right"><b>${t.amount<0?"−":"+"}${fmt2(Math.abs(t.amount))}</b></td></tr>`).join("")}</table></div>`:"<p class='muted'>No transactions yet — apna pehla <b>Top Up</b> karein.</p>"}
      </div>
    </div></div>`;
}
/* ---------- wallet top-up (deposit) ----------
   The screenshot input used to have no handler at all, so the payment proof was thrown
   away. It is now downscaled, stored per-transaction, and shown to the admin. */
let PROOFS = store.get("nukto.proofs", {});       // txn id -> data URL (kept out of the txn record)
let _proofDraft = null;                            // data URL picked in the modal, not yet submitted
function _saveProofs(){
  // keep only the newest 25 proofs so screenshots can never eat the storage quota
  const keys = Object.keys(PROOFS);
  if(keys.length > 25){ keys.slice(0, keys.length-25).forEach(k=>{ delete PROOFS[k]; }); }
  store.set("nukto.proofs", PROOFS);
}
function viewProof(tid){
  const src = PROOFS[tid];
  if(!src){ openModal(`<h3>Payment proof</h3><p class="muted">Is request ke saath screenshot upload nahi hua (ya doosre device se submit hui thi). Customer ka <b>Transaction ID</b> apne EasyPaisa/JazzCash statement se match karein.</p><button class="btn btn-outline" style="width:100%;justify-content:center" onclick="closeModal()">Close</button>`); return; }
  openModal(`<h3>Payment proof</h3><img src="${src}" alt="payment screenshot" style="width:100%;border-radius:12px;border:1px solid var(--line)"><button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:10px" onclick="closeModal()">Close</button>`);
}
// downscale to <=1000px @ 0.7 jpeg so a proof costs ~80–150 KB, not 3 MB
function _readProof(file){
  return new Promise((resolve,reject)=>{
    if(!file) return resolve(null);
    if(!/^image\//.test(file.type)) return reject(new Error("Sirf image file (JPG/PNG) upload karein"));
    const fr=new FileReader();
    fr.onerror=()=>reject(new Error("File read nahi ho saki"));
    fr.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error("Image open nahi ho saki"));
      img.onload=()=>{
        const max=1000, sc=Math.min(1, max/Math.max(img.width,img.height));
        const cv=document.createElement("canvas");
        cv.width=Math.max(1,Math.round(img.width*sc)); cv.height=Math.max(1,Math.round(img.height*sc));
        cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
        const url=cv.toDataURL("image/jpeg",0.7);
        if(url.length>900000) return reject(new Error("Screenshot bohat bari hai — chhoti image bhejein"));
        resolve(url);
      };
      img.src=fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function pickProof(input){
  const f=input.files&&input.files[0];
  _proofDraft=null;
  const hint=$id("dep_proof_hint");
  if(!f){ if(hint) hint.textContent=""; return; }
  if(hint) hint.textContent="Reading…";
  _readProof(f).then(url=>{ _proofDraft=url; if(hint) hint.textContent="✅ "+f.name+" ready"; })
               .catch(e=>{ if(hint) hint.textContent="⚠️ "+e.message; });
}
function openDeposit(){
  _proofDraft=null;
  openModal(`<h3>💳 Top Up Wallet</h3>
  <div class="notice info"><b>Step 1:</b> neeche diye account par amount bhejein<br>💚 EasyPaisa: <b>${esc(settings.easypaisa)}</b> &nbsp;·&nbsp; ❤️ JazzCash: <b>${esc(settings.jazzcash)}</b><br><b>Step 2:</b> apna Transaction ID (TID) aur screenshot yahan submit karein.<br><b>Step 3:</b> team verify karke balance add kar degi.</div>
  <div class="field"><label class="label">Amount (min Rs. 100) *</label><input class="input" type="number" id="dep_amt" min="100" step="1" placeholder="e.g. 1000"></div>
  <div class="field"><label class="label">Payment Method *</label><div class="radio on" onclick="pmPick(this,event)"><input type="radio" name="dpm" value="easypaisa" checked> 💚 EasyPaisa — <b>${esc(settings.easypaisa)}</b></div><div class="radio" onclick="pmPick(this,event)"><input type="radio" name="dpm" value="jazzcash"> ❤️ JazzCash — <b>${esc(settings.jazzcash)}</b></div></div>
  <div class="field"><label class="label">Transaction ID (TID) *</label><input class="input" id="dep_ref" placeholder="e.g. 9135571024"></div>
  <div class="field"><label class="label">Payment Screenshot</label><input class="input" type="file" accept="image/*" onchange="pickProof(this)"><div id="dep_proof_hint" class="muted" style="font-size:12px;margin-top:4px"></div></div>
  <div class="field"><label class="label">Your Name (as on the payment) *</label><input class="input" id="dep_name" value="${esc(user?user.fullName:"")}"></div>
  <div class="field"><label class="label">Your Phone *</label><input class="input" type="tel" id="dep_phone" value="${esc(user?user.phone:"")}" maxlength="14"></div>
  <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="submitDeposit()">Submit Top-Up Request</button>
  <p class="muted" style="font-size:12px;margin-top:8px">Withdrawal available nahi hai — wallet balance sirf orders ke liye hai.</p>`);
}
function submitDeposit(){
  if(!user){ toast("Pehle login karein"); return; }
  const amt=Math.round(Number($id("dep_amt").value)||0);
  const ref=$id("dep_ref").value.trim();
  const nm=$id("dep_name").value.trim();
  const ph=$id("dep_phone").value.trim();
  const pmEl=document.querySelector('input[name="dpm"]:checked');
  const pm=pmEl?pmEl.value:"easypaisa";
  if(!amt || amt<100){ toast("Minimum top-up is Rs. 100"); return; }
  if(!/^[A-Za-z0-9-]{4,40}$/.test(ref)){ toast("Sahi Transaction ID likhein (kam az kam 4 characters)"); return; }
  if(!nm || nm.length<3){ toast("Payment wala naam likhein"); return; }
  if(!isValidPhone(ph)){ toast("Phone number is not correct ❌ — 03XXXXXXXXX"); return; }
  if(txns.some(t=> t.type==="deposit" && t.status==="pending" && String(t.ref||"").toUpperCase()===ref.toUpperCase())){ toast("Yeh Transaction ID pehle submit ho chuki hai"); return; }
  const id="T-"+Date.now().toString(36).toUpperCase().slice(-6);
  const phone=normalizePhone(ph);
  txns.unshift({id, type:"deposit", amount:amt, method:pm, status:"pending",
    date:new Date().toISOString().slice(0,10), ref,
    userId:user.id, userName:nm, userEmail:user.email||"", userPhone:phone,
    has_proof:!!_proofDraft});
  if(_proofDraft){ PROOFS[id]=_proofDraft; _saveProofs(); _proofDraft=null; }
  user.phone=phone;
  saveAll(); pushCloud(false); closeModal(); render();
  toast("Top-up request bhej di gayi ⏳ — verify hote hi balance add ho jaayega");
}

/* ---------- ADMIN ---------- */
function adminLoginForm(){ return `<div class="wrap"><div class="auth-card" style="max-width:380px"><h2>🔐 Admin / Team Login</h2><p class="sub">Apna name aur password enter karein — role ke mutabiq access milega.</p>
  <div class="field"><label class="label">Username</label><input class="input" id="a_user"></div>
  <div class="field"><label class="label">Password</label><input class="input" type="password" id="a_pass"></div>
  <div class="field"><label class="label">2FA PIN (agar aapke account par set hai)</label><input class="input" type="password" id="a_pin" placeholder="••••"></div>
  <button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="adminLogin()">Login to Dashboard</button></div></div>`; }
function tryLogin(u,p){ const h=sha256(String(p==null?"":p));
  const un=String(u==null?"":u).trim().toLowerCase();
  if(!un || !h) return null;
  if(un===ADMIN_USER.toLowerCase() && h===ADMIN_HASH) return {name:ADMIN_USER, role:"owner"};
  const m=allTeamMembers().find(x=>String(x.name||"").toLowerCase()===un);
  if(m && m.pass===h) return {name:m.name, role:m.role};
  return null; }
/* Brute-force guard: 5 wrong tries per username lock that username for 10 minutes.
   Counters live in localStorage (a static site has no server session), so this is a
   speed-bump, not a fortress — the real lock is the `admin-auth` Edge Function,
   which rate-limits per IP inside the database. */
function loginLockState(u){
  const all=store.get("nukto.loginLock",{})||{};
  const k=String(u||"").trim().toLowerCase();
  return all[k]||{fails:0,until:0};
}
function loginLockBump(u){
  const all=store.get("nukto.loginLock",{})||{};
  const k=String(u||"").trim().toLowerCase();
  const st=all[k]||{fails:0,until:0};
  st.fails=(st.fails||0)+1;
  if(st.fails>=5){ st.until=Date.now()+10*60*1000; st.fails=0; }
  all[k]=st; store.set("nukto.loginLock",all);
  return st;
}
function loginLockClear(u){
  const all=store.get("nukto.loginLock",{})||{};
  delete all[String(u||"").trim().toLowerCase()];
  store.set("nukto.loginLock",all);
}
function adminLogin(){
  const u=$id("a_user")?$id("a_user").value.trim():"", p=$id("a_pass")?$id("a_pass").value:"";
  if(!u||!p){ toast("Enter username and password"); return; }
  const lock=loginLockState(u);
  if(lock.until && lock.until>Date.now()){
    const mins=Math.max(1,Math.ceil((lock.until-Date.now())/60000));
    toast("🔒 Bahut koshishein — "+mins+" minute baad try karein");
    return;
  }
  const pin=(($id("a_pin")||{}).value||"");
  /* 1) Local check against the SHA-256 hashes that ship with the site — instant, and it
        keeps working offline / on file:// / if Supabase is down. No plaintext anywhere. */
  const ses=tryLogin(u,p);
  if(ses){ finishAdminLogin(ses,pin); return; }
  /* 2) Local check failed → count the strike immediately (so a flood of tries is throttled
        even before the network answers), then ask Supabase (`admin-auth` Edge Function): that
        is what makes a password rotated in the database work without redeploying the site. */
  const st=loginLockBump(u);
  verifyAdminOnServer(u,p).then(remote=>{
    if(remote){ finishAdminLogin(remote,pin); return; }
    toast(st.fails>=4 ? "❌ Ghalat credentials ("+st.fails+"/5) — account lock hone wala hai" : "Invalid credentials ❌");
  }).catch(()=>{ toast("Invalid credentials ❌"); });
}
function finishAdminLogin(ses,pin){
  const mem=allTeamMembers().find(m=>String(m.name).toLowerCase()===String(ses.name).toLowerCase());
  const needPin = ses.role==="owner" ? (store.get("nukto.ownerPin","")||"") : ((mem||{}).pin||"");
  if(needPin && sha256(pin||"")!==needPin){ toast("🔐 2FA PIN ghalat hai ❌"); return; }
  loginLockClear(ses.name);
  session=ses; admin=true; store.set("nukto.session",session);
  logAct("logged in ("+(ROLES[session.role]||{}).label+")");
  saveAll(); render();
  toast("Welcome "+session.name+" · "+((ROLES[session.role]||{}).label||session.role)+" ✅");
  location.hash="admin:dashboard";
}
/* Server verification (best-effort). Resolves {name, role, token} or null when the function
   is not deployed / the device is offline — the local hash check has already been tried. */
async function verifyAdminOnServer(u,p){
  try{
    if(!supabase || !supabase.url) return null;
    const r=await fetch(supaFn("admin-auth"),{method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({username:u,password:p})});
    if(!r.ok) return null;
    const d=await r.json();
    if(d && d.ok && d.role){
      if(d.token) store.set("nukto.sessionToken", d.token);
      return {name:d.username||u, role:d.role};
    }
    return null;
  }catch(e){ return null; }
}
function adminLogout(){ logAct('logged out'); admin=false; session=null; store.del("nukto.session"); saveAll(); render(); location.hash="home"; }

const ANAV=[
  ["dashboard","📊","Dashboard","main"],
  ["users","👥","Users","ops"],
  ["products","📦","Products","catalog"],
  ["categories","📁","Categories","catalog"],
  ["dropshipping","🚚","Dropshipping","catalog"],
  ["pricing","💰","Pricing","catalog"],
  ["orders","🛒","Orders","ops"],
  ["delivery","🚚","Delivery","ops"],
  ["complaints","⚠️","Complaints","ops"],
  ["reviews","⭐","Reviews","ops"],
  ["wallet","👛","Wallet","finance"],
  ["returns","↩️","Returns","ops"],
  ["analytics","📈","Analytics","growth"],
  ["coupons","🎟️","Coupons","growth"],
  ["integy","🔌","Integrations","config"],
  ["settings","⚙️","Settings","config"],
];
function adminLayout(content,active){
  const navHelper=group=>ANAV.filter(a=>a[3]===group&&canGroup(group)).map(a=>`<a class="${a[0]===active?"on":""}" href="#admin:${a[0]}">${a[1]} ${a[2]}</a>`).join("");
  return `<div class="admin-body"><aside class="aside">
    <div class="alogo"><img class="logo-ico" src="${BRAND.logo}" width="30" height="30" alt="" decoding="async"><span class="aword">${esc(BRAND.wordMain)}<span>${esc(BRAND.wordSub)}</span></span></div><div class="asub">ADMIN · ${session?esc(session.name)+" · "+ROLES[session.role].label:""} · ${allProducts().length.toLocaleString()} products</div>
    <div class="sect">Overview</div>${navHelper("main")}
    <div class="sect">Catalog</div>${navHelper("catalog")}
    <div class="sect">Operations</div>${navHelper("ops")}
    <div class="sect">Finance</div>${navHelper("finance")}
    <div class="sect">Config</div>${navHelper("config")}
    ${role()&&role().team?`<div class="sect">Team</div><a class="${active==="team"?"on":""}" href="#admin:team">🧑🤝‍ Team Members</a>`:""}
    <div class="sect">Session</div><a href="#" style="color:#f87171" onclick="adminLogout()">🚪 Logout</a>
  </aside><div class="main-admin">${content}</div></div>`;
}

function adminDashboard(){
  const revenue=orders.filter(o=>o.paymentStatus==="verified").reduce((a,o)=>a+o.total,0);
  return adminLayout(`
    <h1 style="margin-top:0">Dashboard</h1>
    <div class="stats">
      <div class="stat"><div class="l">Total Revenue</div><div class="t">${fmt2(revenue)}</div></div>
      <div class="stat"><div class="l">Products</div><div class="v">${allProducts().length.toLocaleString()}</div></div>
      <div class="stat"><div class="l">Total Orders</div><div class="v">${orders.length}</div></div>
      <div class="stat"><div class="l">Users</div><div class="v">${users.length+(user?1:0)}</div></div>
      <div class="stat"><div class="l">Pending Orders</div><div class="v">${orders.filter(o=>o.orderStatus==="pending").length}</div></div>
      <div class="stat"><div class="l">Avg Order Value</div><div class="t">${orders.length?fmt2(revenue/orders.length):"—"}</div></div>
      <div class="stat"><div class="l">Delivery Fee</div><div class="t">${fmt(settings.deliveryFee)}</div></div>
      <div class="stat"><div class="l">Pending Deposits</div><div class="v">${txns.filter(t=>t.type==="deposit"&&t.status==="pending").length}</div></div>
      <div class="stat"><div class="l">Low Stock (≤10)</div><div class="v" style="color:${allProducts().filter(p=>p.stock>0&&p.stock<=10).length?'#b45309':'inherit'}">${allProducts().filter(p=>p.stock>0&&p.stock<=10).length}</div></div>
      <div class="stat"><div class="l">Out of Stock</div><div class="v">${allProducts().filter(p=>p.stock===0).length}</div></div>
    </div>
    ${allProducts().filter(p=>p.stock>0&&p.stock<=10).length?`<div class="notice warn" style="margin-top:14px"><b>⚠️ Low-stock alert:</b> ${allProducts().filter(p=>p.stock>0&&p.stock<=10).slice(0,6).map(p=>esc(p.name.slice(0,34))+" ("+p.stock+")").join(" · ")}${allProducts().filter(p=>p.stock>0&&p.stock<=10).length>6?" …":""}</div>`:""}
    <div class="two" style="margin-top:20px">
      <div class="panel"><h3>Recent Orders</h3>${orders.length?`<table><tr><th>ID</th><th>Items</th><th>Payment</th><th>Status</th><th>Total</th></tr>${orders.slice(0,8).map(o=>`<tr><td><b>${o.id}</b></td><td>${o.items.reduce((a,i)=>a+i.qty,0)}</td><td><span class="pill ${o.pm==="wallet"?"ok":"pend"}">${o.pm}</span></td><td><span class="pill ${o.paymentStatus==="verified"?"ok":"pend"}">${o.paymentStatus}</span></td><td>${fmt2(o.total)}</td></tr>`).join("")}</table>`:"<p class='muted'>No orders yet.</p>"}</div>
      <div class="panel"><h3>Catalog Snapshot</h3><div class="summary-line"><span>Total products</span><b>${allProducts().length.toLocaleString()}</b></div><div class="summary-line"><span>With image</span><b>${allProducts().filter(p=>p.img).length.toLocaleString()}</b></div><div class="summary-line"><span>Out of stock</span><b>${allProducts().filter(p=>p.stock===0).length.toLocaleString()}</b></div><div class="summary-line"><span>Trending</span><b>${allProducts().filter(p=>p.t).length.toLocaleString()}</b></div><div class="summary-line"><span>Gadgets</span><b>${allProducts().filter(p=>p.g).length.toLocaleString()}</b></div></div>
      <div class="panel" style="margin-top:20px"><h3 style="margin-top:0">🕘 Recent Activity (team log)</h3>
        ${activity.length?`<table><tr><th>When</th><th>Who</th><th>Action</th></tr>${activity.slice(0,12).map(a=>`<tr><td class="muted" style="white-space:nowrap">${esc((a.t||"").replace("T"," ").slice(0,16))}</td><td><b>${esc(a.who)}</b></td><td>${esc(a.msg)}</td></tr>`).join("")}</table>`:"<p class='muted'>Abhi koi activity nahi.</p>"}
      </div>
      ${(function(){
        const ev = store.get("nukto.security", []) || [];
        return `<div class="panel" style="margin-top:20px"><h3 style="margin-top:0">🛡️ Security events (runtime guard)</h3>` +
          (ev.length
            ? `<p class="muted">Guard ne ${ev.length} event(s) block/report kiye — INCIDENT.md dekhein.</p>` +
              `<ul style="margin:0;padding-left:18px;font-size:12.5px">` +
              ev.slice(0,8).map(e=>`<li><code style="word-break:break-all">${esc(String(e))}</code></li>`).join("") + `</ul>`
            : `<p class="muted">Koi unknown-domain, injection ya clipboard event record nahi hua. ✅</p>`) +
          `</div>`;
      })()}
    </div>`,"dashboard");
}

let adminProductsQ="", adminProductsCat="all", adminProductsTag="all", adminProductsPage=1, adminProductsPer=50;
let adminSel = new Set();
function adminProducts(){
  let list=[...allProducts()];
  const q=adminProductsQ.toLowerCase();
  if(q) list=list.filter(p=>p.name.toLowerCase().includes(q)||p.id.toLowerCase().includes(q)||p.catLabel.toLowerCase().includes(q));
  if(adminProductsCat!=="all") list=list.filter(p=>p.cat===adminProductsCat);
  if(adminProductsTag!=="all") list=list.filter(p=>productTags(p).includes(adminProductsTag));
  const total=list.length;
  const pages=Math.ceil(total/adminProductsPer);
  const slice=list.slice((adminProductsPage-1)*adminProductsPer, adminProductsPage*adminProductsPer);
  return adminLayout(`
    <h1 style="margin-top:0">Products <span class="muted" style="font-size:14px">(${allProducts().length.toLocaleString()} total)</span></h1>
    <p class="muted" style="margin-top:-6px">Price, stock, image, category, description — sab edit karein. Edits save hote hain aur dubaara load par bhi rahte hain.</p>
    <div class="toolbar">
      <input class="input" style="max-width:260px" placeholder="🔍 Search products..." value="${esc(adminProductsQ)}" oninput="adminProductsQ=this.value;adminProductsPage=1;debRender()">
      <select class="select" style="max-width:200px" onchange="adminProductsCat=this.value;adminProductsPage=1;render()">
        <option value="all">All categories</option>
        ${CATEGORIES.slice(0,28).map(c=>`<option ${adminProductsCat===c.id?"selected":""} value="${c.id}">${esc(c.name)}</option>`).join("")}
      </select>
      <select class="select" style="max-width:180px" onchange="adminProductsTag=this.value;adminProductsPage=1;render()">
        <option value="all">All tags</option>
        ${TAGS.map(t=>`<option ${adminProductsTag===t.id?"selected":""} value="${t.id}">${t.label}</option>`).join("")}
      </select>
      <button class="btn btn-emerald" onclick="openEditProduct(null)">➕ Add Product</button>
      <button class="btn btn-outline" onclick="openImportModal()">⬆️ Bulk Import / Upload</button>
    </div>
    <div class="toolbar" style="padding:10px;background:var(--card);border:1px solid var(--line);border-radius:14px">
      <button class="btn btn-outline" style="padding:8px 14px" onclick="adminToggleSel()">☑️ Select page</button>
      <button class="btn btn-gold" style="padding:8px 14px" onclick="bulkDisc10()">🏷️ 10% off</button>
      <button class="btn btn-outline" style="padding:8px 14px" onclick="bulkStock0()">🚫 Out of stock</button>
      <button class="btn btn-danger" style="padding:8px 14px" onclick="bulkDeleteSel()">🗑️ Delete</button>
      <span class="muted" style="font-size:12px"><b id="selcount">0</b> selected</span>
    </div>
    <div class="panel" style="padding:0;overflow:auto">
      <table><tr><th><input type="checkbox" onclick="adminToggleSel()"></th><th>Img</th><th>Name</th><th>Cat</th><th>Tags</th><th>Cost</th><th>Price</th><th>Discount</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
      ${slice.map(p=>{const ratio=p.price&&p.cost?(p.price/p.cost):0;return `<tr>
        <td><input type="checkbox" class="selchk" data-id="${p.id}" ${adminSel.has(p.id)?"checked":""} onchange="adminSelChk('${p.id}',this.checked)"></td>
        <td><div class="th-img"><span>${p.emoji}</span>${p.img?mediaHTML(p,{cls:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"}):""}</div></td>
        <td class="line-clamp2" style="max-width:240px"><b>${esc(p.name)}</b><div class="muted" style="font-size:11px">${esc(p.id)}</div></td>
        <td>${esc(p.catLabel)}</td>
        <td style="max-width:120px">${productTags(p).map(id=>{const t=getTag(id);return `<span class="pill ${t&&t.cls}" style="font-size:10px;margin:1px">${t?t.label.replace(/^[^ ]+ /,""):id}</span>`;}).join("")||"<span class='muted'>—</span>"}</td>
        <td>${fmt(p.cost)}</td><td><b>${fmt(salePrice(p,p.price))}</b>${discountPct(p)?`<div class="muted" style="font-size:10px;text-decoration:line-through">${fmt(p.price)}</div>`:""}</td>
        <td style="white-space:nowrap"><input type="number" min="0" max="90" step="1" value="${discountPct(p)||""}" placeholder="0%" style="width:58px;padding:5px;border:1px solid var(--line);border-radius:8px" onchange="setProductDiscount('${p.id}',this.value)"><span class="muted">%</span></td>
        <td><input type="number" value="${p.stock}" min="0" style="width:58px;padding:5px;border:1px solid var(--line);border-radius:8px" onchange="editProductField('${p.id}','stock',Number(this.value))"></td>
        <td><span class="pill ${p.stock===0?"bad":p.stock<=10?"pend":"ok"}">${p.stock===0?"Out":p.stock<=10?"Low":"Active"}</span></td>
        <td><button class="pill info" style="border:0" onclick="openEditProduct('${p.id}')">Edit</button> <button class="pill bad" style="border:0" onclick="delProduct('${p.id}')">Delete</button></td>
      </tr>`;}).join("")}
      </table>
    </div>
    <div class="pagination">
      <button ${adminProductsPage<=1?"disabled":""} onclick="adminProductsPage--;render()">‹</button>
      <span class="muted" style="font-size:12px;align-self:center">Page ${adminProductsPage}/${pages} · ${total.toLocaleString()} results</span>
      <button ${adminProductsPage>=pages?"disabled":""} onclick="adminProductsPage++;render()">›</button>
    </div>`,"products");
}
function editProductField(id,field,val){ if(!needEdit())return;
  const p0=prod(id);
  const stockChanged = field==="stock" && p0 && Number(p0.stock)!==Number(val);
  prodEdit[id]=prodEdit[id]||{};
  prodEdit[id][field]=val;
  const p=prod(id); if(p){ p[field]=val; }
  markStorefrontDirty(stockChanged?id:null);
  saveAll(); debRender();
}
function openEditProduct(id){
  const p=id?prod(id):null;
  const fields=p?{name:p.name,price:p.price,cost:p.cost,stock:p.stock,img:p.img,desc:p.desc,cat:p.cat,catLabel:p.catLabel,emoji:p.emoji,gal:p.gal||[],vars:p.vars||[]}:{name:"",price:0,cost:0,stock:0,img:"",desc:"",cat:"gadgets",catLabel:"Gadgets",emoji:"📦",gal:[],vars:[]};
  openModal(`<h3>${p?"✏️ Edit Product":"➕ Add Product"}</h3>
    <input type="hidden" id="ep_id" value="${esc(id||"")}">
    <div class="field"><label class="label">Title / Name</label><input class="input" id="ep_name" value="${esc(fields.name)}"></div>
    <div class="grid2">
      <div class="field"><label class="label">Cost (supplier)</label><input class="input" type="number" id="ep_cost" value="${fields.cost}"></div>
      <div class="field"><label class="label">Selling Price (PKR)</label><input class="input" type="number" id="ep_price" value="${fields.price}"></div>
    </div>
    <div class="grid2">
      <div class="field"><label class="label">Stock</label><input class="input" type="number" id="ep_stock" value="${fields.stock}"></div>
      <div class="field"><label class="label">Emoji</label><input class="input" id="ep_emoji" value="${esc(fields.emoji)}"></div>
    </div>
    <div class="field"><label class="label">Category</label><input class="input" id="ep_cat" value="${esc(fields.catLabel)}"></div>
    <div class="field"><label class="label">Media URL (image ya video .mp4)</label><input class="input" id="ep_img" value="${esc(fields.img)}"><div style="font-size:11px;color:var(--muted);margin-top:4px">${isVideoUrl(fields.img)?"ℹ️ Current media VIDEO hai — website par play button ke sath chalegi.":"Paste an image/video URL, or leave blank for emoji."}</div></div>
    <div class="field"><label class="label">Gallery (ek URL per line)</label><textarea class="textarea" id="ep_gal" style="min-height:70px">${esc(fields.gal.join("\n"))}</textarea></div>
    ${fields.vars.length?`<div class="field"><label class="label">Variations (ek line: label | price)</label><textarea class="textarea" id="ep_vars" style="min-height:90px">${esc(fields.vars.map(v=>(v.la||v.label||"")+" | "+(v.pr!=null?v.pr:(v.price||0))).join("\n"))}</textarea></div>`:`<input type="hidden" id="ep_vars" value="">`}
    <div class="field"><label class="label">Description</label><textarea class="textarea" id="ep_desc">${esc(fields.desc)}</textarea></div>
    <div style="display:flex;gap:10px"><button class="btn btn-emerald" style="flex:1;justify-content:center" onclick="saveEditProduct()">Save</button><button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button></div>
  `);
}
function saveEditProduct(){
  if(!needEdit())return;
  const id=$id("ep_id").value;
  const gal=($id("ep_gal").value||"").split("\n").map(x=>x.trim()).filter(Boolean);
  const varsRaw=($id("ep_vars")&&$id("ep_vars").value||"").trim();
  const vars=varsRaw?varsRaw.split("\n").map(line=>{const a=line.split("|");return {la:(a[0]||"").trim(),pr:Number(a[1])||0};}).filter(v=>v.la):null;
  const data={name:$id("ep_name").value.trim(),cost:Number($id("ep_cost").value)||0,price:Number($id("ep_price").value)||0,stock:Number($id("ep_stock").value)||0,emoji:$id("ep_emoji").value||"📦",catLabel:$id("ep_cat").value.trim(),img:$id("ep_img").value.trim(),desc:$id("ep_desc").value.trim(),gal:gal};
  if(vars) data.vars=vars;
  if(!id){
    const newId="new-"+Date.now();
    const np=Object.assign({id:newId,cat:"gadgets",catLabel:data.catLabel||"Gadgets",g:0,c:0,t:0,m:0,store:"Manual"},data);
    PRODUCTS.unshift(np);
    if(!customProducts.some(x=>x.id===newId)) customProducts.push(np);
    store.set("nukto.customProducts",customProducts);
    markStorefrontDirty();
  } else {
    const p=prod(id); const _stockChanged=p&&Number(p.stock)!==Number(data.stock); Object.assign(p,data);
    prodEdit[id]=Object.assign(prodEdit[id]||{},data);
    markStorefrontDirty(_stockChanged?id:null);
  }
  logAct((id?"edited product ":"added product ")+ (id||"new")); CATEGORIES=buildCategories(); saveAll(); closeModal(); toast("Product saved ✅"); render();
}
function delProduct(id){ if(!needEdit())return; const p=prod(id); if(!p)return; if(!confirm("Delete ‘"+p.name+"’?"))return; PRODUCTS=PRODUCTS.filter(x=>x.id!==id); delete prodEdit[id]; customProducts=customProducts.filter(x=>x.id!==id); if(!deletedIds.includes(id)) deletedIds.push(id); store.set("nukto.deletedIds",deletedIds); store.set("nukto.customProducts",customProducts); logAct("deleted product "+id); CATEGORIES=buildCategories(); markStorefrontDirty(); saveAll(); render(); toast("Product deleted"); }
function openImportModal(){ if(!needEdit())return;
  openModal(`<h3>⬆️ Bulk Import / Upload Products</h3>
    <p class="muted">Weekly CSV parts ka staged JSON (data/stage/part_N.json) yahan paste ya file choose karein — products admin panel se upload ho kar website par live ho jate hain. Duplicate IDs automatically skip hoti hain.</p>
    <div class="field"><label class="label">JSON file choose karein</label><input type="file" id="imp_file" accept=".json,.csv" onchange="impFile(this)"></div>
    <div class="field"><label class="label">ya JSON paste karein</label><textarea class="textarea" id="imp_txt" style="min-height:160px" placeholder='{"products":[ ... ]}  ya  [ ... ]'></textarea></div>
    <div style="display:flex;gap:10px"><button class="btn btn-emerald" style="flex:1;justify-content:center" onclick="adminImportFromText()">🚀 Upload Products</button><button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button></div>`);
}
function impFile(inp){ const f=inp.files&&inp.files[0]; if(!f)return; const r=new FileReader();
  r.onload=()=>{ const t=$id("imp_txt"); if(!t)return;
    if(/\.csv$/i.test(f.name||"")){ const arr=wooCSVToProducts(String(r.result)); t.value=JSON.stringify({products:arr}); toast("📄 CSV parsed: "+arr.length+" products ready to upload"); }
    else t.value=String(r.result); };
  r.readAsText(f); }
function parseCSVRows(text){ const rows=[]; let row=[],cur="",q=false;
  for(let i=0;i<text.length;i++){ const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
    else if(c==='"') q=true;
    else if(c===","){ row.push(cur); cur=""; }
    else if(c==="\n"){ row.push(cur); rows.push(row); row=[]; cur=""; }
    else if(c!=="\r") cur+=c; }
  if(cur!==""||row.length){ row.push(cur); rows.push(row); }
  return rows; }
function wooCSVToProducts(text){
  const rows=parseCSVRows(text); if(rows.length<2) return [];
  const head=rows[0].map(h=>h.trim()); const ix=n=>head.indexOf(n);
  const get=(r,n)=>{ const i=ix(n); return i<0?"":(r[i]||""); };
  const parents=[],varis=[];
  rows.slice(1).forEach(r=>{
    if(r.length<2) return;
    const type=get(r,"Type").trim();
    if(type==="variation"){ varis.push(r); return; }
    const sku=get(r,"SKU").trim(); if(!sku) return;
    const imgs=get(r,"Images").split(",").map(x=>x.trim()).filter(Boolean);
    const top=(get(r,"Categories")||"").split(",")[0].split(">")[0].trim()||"Other";
    let name=get(r,"Name").trim();
    if(!name){ const m=(get(r,"Description")||"").match(/Product Title\s*\n+([^\n]+)/); name=m?m[1].trim():"(Untitled "+sku+")"; }
    const cost=Number(get(r,"Regular price"))||0;
    parents.push({id:sku,name:name,catLabel:top,cost:cost,price:cost,
      stock:get(r,"In stock?").trim()==="1"?60:0,img:imgs[0]||"",gal:imgs.slice(1),
      desc:get(r,"Description").trim(),store:get(r,"Store").trim(),vars:[]});
  });
  const bySku={}; parents.forEach(pp=>bySku[pp.id]=pp);
  varis.forEach(v=>{
    const num=(get(v,"Parent ID")||"").trim().replace(/\.0+$/,"");
    let parent=bySku["hhc-"+num]||bySku[num];
    if(!parent){ const m=(get(v,"SKU")||"").match(/^(hhc-\d+)-/); parent=m?bySku[m[1]]:null; }
    if(parent) parent.vars.push({la:(get(v,"Variation Attributes")||"").trim()||"Variant",pr:Number(get(v,"Regular price"))||0});
  });
  parents.forEach(pp=>{ if(!pp.price&&pp.vars.length) pp.price=Math.min.apply(null,pp.vars.map(x=>x.pr)); });
  return parents;
}
function adminImportProducts(arr){
  if(!needEdit()) return {ok:false,added:0,why:"read-only role"};
  if(typeof arr==="string"){ try{ arr=JSON.parse(arr); }catch(e){ return {ok:false,added:0,why:"invalid JSON"}; } }
  if(arr && !Array.isArray(arr) && Array.isArray(arr.products)) arr=arr.products;
  if(!Array.isArray(arr)) return {ok:false,added:0,why:"expected products array"};
  let added=0;
  for(const raw of arr){
    if(!raw || typeof raw!=="object") continue;
    const id=raw.id||("new-"+Date.now()+"-"+added);
    if(prod(id)) continue;
    const np=Object.assign({cat:"other",catLabel:"Other",emoji:"📦",cost:0,price:0,stock:60,gal:[],vars:[],tags:[],g:0,c:0,t:0,m:0,store:"Import",new:1,desc:"",img:""},raw,{id:id});
    PRODUCTS.unshift(np); customProducts.push(np); added++;
  }
  if(added) markStorefrontDirty(); store.set("nukto.customProducts",customProducts); if(added) logAct("uploaded "+added+" products via bulk import"); CATEGORIES=buildCategories(); saveAll(); render();
  return {ok:true,added:added};
}
function adminImportFromText(){ const r=adminImportProducts($id("imp_txt").value); if(!r.ok){ toast("❌ "+(r.why||"import failed")); return; } closeModal(); toast("✅ "+r.added+" products uploaded via admin panel"); }
function addProductFresh(){ openEditProduct(null); }
// --- bulk actions (select rows → apply to all) ---
function adminSelChk(id,on){ if(on) adminSel.add(id); else adminSel.delete(id); const c=$id("selcount"); if(c) c.textContent=adminSel.size; }
function adminToggleSel(){ const boxes=document.querySelectorAll(".selchk"); let all=true; boxes.forEach(b=>{ if(!b.checked) all=false; }); boxes.forEach(b=>{ b.checked=!all; const id=b.getAttribute("data-id"); if(id){ if(b.checked) adminSel.add(id); else adminSel.delete(id); } }); const c=$id("selcount"); if(c) c.textContent=adminSel.size; }
function bulkDisc10(){ if(!needEdit())return; if(!adminSel.size){ toast("Pehle products select karo"); return; } adminSel.forEach(id=>{ if(prod(id)) productDiscounts[id]=10; }); markStorefrontDirty(); saveAll(); render(); toast("Editable 10% discount applied to "+adminSel.size+" products ✅"); }
function bulkStock0(){ if(!needEdit())return; if(!adminSel.size){ toast("Pehle products select karo"); return; } adminSel.forEach(id=>{ const p=prod(id); if(p){ if(Number(p.stock)!==0){ p.stock=0; markStorefrontDirty(id); } prodEdit[id]=prodEdit[id]||{}; prodEdit[id].stock=0; } }); saveAll(); render(); toast("Set out of stock ✅"); }
function bulkDeleteSel(){ if(!needEdit())return; if(!adminSel.size){ toast("Pehle products select karo"); return; } if(!confirm("Delete "+adminSel.size+" selected products?"))return; adminSel.forEach(id=>{ PRODUCTS=PRODUCTS.filter(x=>x.id!==id); delete prodEdit[id]; customProducts=customProducts.filter(x=>x.id!==id); if(!deletedIds.includes(id)) deletedIds.push(id); }); store.set("nukto.deletedIds",deletedIds); store.set("nukto.customProducts",customProducts); adminSel=new Set(); CATEGORIES=buildCategories(); markStorefrontDirty(); saveAll(); render(); toast("Deleted selected products ✅"); }

function adminCategories(){
  return adminLayout(`
    <h1 style="margin-top:0">Categories</h1>
    <div class="notice info"><b>Add / Edit / Delete karein.</b> Naya category add karte hi filters aur home grid mein aa jaata hai. <b>Delete</b> se category storefront se chhup jati hai (products delete nahi hote). <b>Edit</b> se name/branding badle.</div>
    <div class="toolbar"><button class="btn btn-emerald" onclick="openCategoryModal()">➕ Add Category</button><span class="muted" style="font-size:13px">${CATEGORIES.length} categories · ${allProducts().length.toLocaleString()} products</span></div>
    <div class="panel" style="margin-top:2px;overflow:auto"><table><tr><th>Icon</th><th>Category</th><th>Slug</th><th>Products</th><th>Status</th><th style="text-align:right">Actions</th></tr>
    ${CATEGORIES.map(c=>`<tr><td style="color:var(--emerald-d)">${catIcon(c.slug,22)}</td><td><b>${esc(c.name)}</b></td><td>${esc(c.slug)}</td><td>${c.count}</td><td><span class="pill ${c.custom?"info":"ok"}">${c.custom?"custom":"catalog"}</span></td>
      <td style="text-align:right;white-space:nowrap"><button class="pill info" style="border:0" onclick="openCategoryModal('${c.slug}')">✏️ Edit</button> <button class="pill bad" style="border:0" onclick="delCategory('${c.slug}')">🗑️ Delete</button></td></tr>`).join("")}
    </table></div>`,"categories");
}
// --- category CRUD (real, persisted) ---
function openCategoryModal(slug){
  const c = slug ? getCat(slug) : null;
  const o = slug ? (catOverrides[slug]||{}) : {};
  const custom = slug ? (customCategories.find(x=>x.slug===slug)||null) : null;
  openModal(`<h3>${c?"✏️ Edit Category":"➕ Add Category"}</h3>
    <input type="hidden" id="c_slug" value="${esc(slug||"")}">
    <div class="field"><label class="label">Category Name *</label><input class="input" id="c_name" value="${esc(c?(o.name||c.name):"")}" placeholder="e.g. Electronics"></div>
    <div class="field"><label class="label">Slug (optional, URL id; leave blank to auto-generate)</label><input class="input" id="c_sluginput" value="${esc(slug||"")}" placeholder="electronics" ${c?"readonly":""}></div>
    <div class="field"><label class="label">Emoji / Icon</label><input class="input" id="c_emoji" value="${esc(c?(o.emoji||c.emoji||"📦"):"📦")}" placeholder="📦"></div>
    <div class="form-row"><button class="btn btn-emerald" onclick="saveCategory()">💾 Save</button><button class="btn btn-outline" onclick="closeModal()">Cancel</button></div>
  `);
}
function saveCategory(){
  if(!needEdit())return;
  const slug=$id("c_slug").value;
  const name=$id("c_name").value.trim();
  const emoji=$id("c_emoji").value.trim()||"📦";
  if(!name){ toast("Enter a category name"); return; }
  if(slug){
    // edit existing — persist rename everywhere
    const custom = customCategories.find(x=>x.slug===slug);
    catOverrides[slug] = Object.assign(catOverrides[slug]||{}, {name, emoji});
    if(custom){ custom.name=name; custom.emoji=emoji; }
    allProducts().forEach(p=>{ if(p.cat===slug) p.catLabel=name; });
    store.set("nukto.catOverrides",catOverrides);
    CATEGORIES=buildCategories();
    markStorefrontDirty(); saveAll(); closeModal(); render(); toast("Category updated ✅");
  } else {
    let nslug=$id("c_sluginput").value.trim().toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-|-$/g,"") || name.toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-|-$/g,"");
    if(!nslug) nslug="cat-"+Date.now();
    if(CATEGORIES.some(c=>c.slug===nslug)){ toast("Slug already exists — use a different name"); return; }
    customCategories.push({slug:nslug, name, emoji});
    catOverrides[nslug]=Object.assign(catOverrides[nslug]||{},{name, emoji});
    store.set("nukto.customCategories",customCategories);
    store.set("nukto.catOverrides",catOverrides);
    CATEGORIES=buildCategories();
    markStorefrontDirty(); saveAll(); closeModal(); render(); toast("Category added ✅");
  }
}
function delCategory(slug){
  const c=getCat(slug); if(!c) return;
  if(!confirm("Hide category ‘"+c.name+"’? (products nahi delete honge)")) return;
  if(!hiddenCategories.includes(slug)) hiddenCategories.push(slug);
  store.set("nukto.hiddenCategories",hiddenCategories);
  CATEGORIES=buildCategories();
  markStorefrontDirty(); saveAll(); render(); toast("Category hidden");
}

function adminDropshipping(){
  const list=PRODUCTS.slice(0,0); // placeholder (real UI below uses state)
  const text=adminDropshipping._q||"";
  const minRatio=adminDropshipping._min||1.5;
  const filtered=allProducts().filter(p=>text?p.name.toLowerCase().includes(text.toLowerCase()):true).filter(p=>p.cost>0&&p.price>0&&(p.price/p.cost)>=minRatio);
  filtered.sort((a,b)=>(b.price/b.cost)-(a.price/a.cost));
  const total=filtered.length;
  const per=40, page=adminDropshipping._pg||1, pages=Math.ceil(total/per), slice=filtered.slice((page-1)*per,page*per);
  return adminLayout(`
    <h1 style="margin-top:0">🚚 Dropshipping <span class="muted" style="font-size:13px">(cost → market price → ratio; here is <b>every product</b> that meets the ratio, sorted by highest margin)</span></h1>
    <div class="toolbar">
      <input class="input" style="max-width:240px" placeholder="🔍 Filter products..." value="${esc(text)}" oninput="adminDropshipping._q=this.value;adminDropshipping._pg=1;debRender()">
      <select class="select" style="max-width:180px" onchange="adminDropshipping._min=Number(this.value);adminDropshipping._pg=1;render()">
        <option value="1.5" ${minRatio===1.5?"selected":""}>Min ratio 1.5×</option>
        <option value="2" ${minRatio===2?"selected":""}>Min ratio 2.0× (50%+)</option>
        <option value="2.5" ${minRatio===2.5?"selected":""}>Min ratio 2.5×</option>
      </select>
      <span class="muted" style="font-size:13px">${total.toLocaleString()} products (ratio ≥ ${minRatio}×)</span>
    </div>
    <div class="panel" style="padding:0;overflow:auto"><table>
      <tr><th>Img</th><th>Product</th><th>Supplier Cost</th><th>Market Price</th><th>Profit</th><th>Profit %</th><th>Ratio</th><th>Edit Price</th></tr>
      ${slice.map(p=>{const ratio=p.price/p.cost; const profit=p.price-p.cost; const pct=(profit/p.price*100); return `<tr>
        <td><div class="th-img"><span>${p.emoji}</span>${p.img?mediaHTML(p,{cls:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"}):""}</div></td>
        <td class="line-clamp2" style="max-width:260px"><b>${esc(p.name)}</b><div class="muted" style="font-size:11px">${esc(p.id)} · ${esc(p.catLabel)}</div></td>
        <td>${fmt(p.cost)}</td>
        <td><input type="number" value="${p.price}" style="width:90px;padding:5px;border:1px solid var(--line);border-radius:8px" onchange="editProductField('${p.id}','price',Number(this.value));editProductField('${p.id}','cost',${p.cost})"></td>
        <td style="color:var(--emerald-d);font-weight:700">+${fmt(profit)}</td>
        <td><span class="pill ${pct>=60?"ok":pct>=50?"pending":"pend"}">${pct.toFixed(0)}%</span></td>
        <td><b>${ratio.toFixed(2)}×</b></td>
        <td><button class="pill info" style="border:0" onclick="openEditProduct('${p.id}')">Edit all</button> <button class="pill bad" style="border:0" onclick="editProductField('${p.id}','stock',0);toast('Marked out of stock')">Out of stock</button></td>
      </tr>`;}).join("")}
    </table></div>
    <div class="pagination"><button ${page<=1?"disabled":""} onclick="adminDropshipping._pg=${page-1};render()">‹</button><span class="muted" style="font-size:12px">Page ${page}/${pages}</span><button ${page>=pages?"disabled":""} onclick="adminDropshipping._pg=${page+1};render()">›</button></div>`,"dropshipping");
}

function adminPricing(){
  const q=(adminPricing._q||"").toLowerCase(); const cf=adminPricing._cat||"all";
  let list=allProducts().filter(p=>p.cost>0);
  if(cf!=="all") list=list.filter(p=>p.catLabel===cf);
  if(q) list=list.filter(p=>p.name.toLowerCase().includes(q)||p.id.toLowerCase().includes(q));
  const per=60, total=list.length, pages=Math.max(1,Math.ceil(total/per));
  const page=Math.max(1,Math.min(adminPricing._pg||1,pages));
  const slice=list.slice((page-1)*per,page*per);
  const cats={}; allProducts().forEach(p=>{ if(p.cost>0) cats[p.catLabel]=(cats[p.catLabel]||0)+1; });
  const catRows=Object.keys(cats).sort((a,b)=>cats[b]-cats[a]).map(l=>`<tr>
    <td><b>${esc(l)}</b></td><td>${cats[l].toLocaleString()}</td><td class="muted">${catDefRatio(l).toFixed(2)}×</td>
    <td><input type="number" step="0.05" min="0" style="width:86px;padding:5px;border:1px solid var(--line);border-radius:8px" value="${curCatRatio(l).toFixed(2)}" onchange="setCatRatio(decodeURIComponent('${encodeURIComponent(l)}'),this.value)"></td>
    <td class="muted" style="font-size:11px">selling = cost × ratio × 0.94${priceGuard?" (min 25% margin guard)":""}</td></tr>`).join("");
  return adminLayout(`
    <h1 style="margin-top:0">Pricing & Ratios <span class="muted" style="font-size:13px">(${total.toLocaleString()} products)</span></h1>
    <div class="notice info"><b>💰 Ratio = market average ÷ aapki cost.</b> Category ka ratio badlein → us category ke sab products reprice. Product ke aakhir mein diya ratio input badlein → sirf woh product reprice. Price foran website par lagti hai.<br><b>🏷️ Product discount:</b> Neeche kisi product ka percentage 0–90 likhein. Ye editable sale discount hai; 0 karne par remove ho jayega. Random offer ke liye kisi bhi product par apni percentage set karein.</div>
    <div class="panel" style="overflow:auto"><h3 style="margin-top:0">Category ratios</h3>
      <label style="display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px"><input type="checkbox" ${priceGuard?"checked":""} onchange="togglePriceGuard(this.checked)"> Loss-guard: kahin bhi 25% margin se neeche price na lage</label>
      <table><tr><th>Category</th><th>Products</th><th>Default</th><th>Current ratio (editable)</th><th>Formula</th></tr>${catRows}</table></div>
    <div class="toolbar" style="margin-top:14px">
      <input class="input" style="max-width:240px" placeholder="🔍 Search products..." value="${esc(adminPricing._q||"")}" oninput="adminPricing._q=this.value;adminPricing._pg=1;debRender()">
      <select class="select" style="max-width:220px" onchange="adminPricing._cat=this.value;adminPricing._pg=1;render()">
        <option value="all">All categories</option>${Object.keys(cats).sort().map(l=>`<option ${cf===l?"selected":""} value="${esc(l)}">${esc(l)}</option>`).join("")}
      </select>
      <button class="btn btn-outline" onclick="applyBulkDisc()">🏷️ Bulk −10%</button>
    </div>
    <div class="panel" style="margin-top:2px;overflow:auto"><table>
      <tr><th>Product</th><th>Category</th><th>Cost</th><th>Selling Price</th><th>Discount</th><th>Stock</th><th>Source</th><th>Ratio (edit → price change)</th></tr>
      ${slice.map(p=>{const r=curProdRatio(p); const custom=(p.id in prodRatios); return `<tr>
        <td class="line-clamp2" style="max-width:260px">${p.emoji} <b>${esc(p.name)}</b><div class="muted" style="font-size:11px">${esc(p.id)}</div></td>
        <td>${esc(p.catLabel)}</td><td>${fmt(p.cost)}</td><td><b>${fmt(salePrice(p,p.price))}</b>${discountPct(p)?`<div class="muted" style="font-size:10px;text-decoration:line-through">${fmt(p.price)}</div>`:""}</td>
        <td><input type="number" min="0" max="90" step="1" value="${discountPct(p)||""}" placeholder="0%" style="width:62px;padding:5px;border:older="0%" style="width:62px;padding:5px;border:1px solid var(--line);border-radius:8px" onchange="setProductDiscount('${p.id}',this.value)">%</td>
        <td>${p.stock===0?'<span class="pill bad">Out</span>':p.stock}</td>
        <td>${custom?'<span class="pill info">custom</span>':'<span class="pill ok">category</span>'}</td>
        <td style="white-space:nowrap"><input type="number" step="0.05" min="0" style="width:78px;padding:5px;border:1px solid var(--line);border-radius:8px" value="${r.toFixed(2)}" onchange="setProdRatio('${p.id}',this.value)">
        ${custom?`<button class="pill bad" style="border:0" onclick="resetProdRatio('${p.id}')">↺</button>`:""}</td>
      </tr>`;}).join("")}
    </table></div>
    ${pages>1?`<div class="pagination"><button ${page<=1?"disabled":""} onclick="adminPricing._pg=${page-1};render()">‹ Prev</button><span class="muted" style="font-size:12px">Page ${page}/${pages}</span><button ${page>=pages?"disabled":""} onclick="adminPricing._pg=${page+1};render()">Next ›</button></div>`:""}`,"pricing");
}
function togglePriceGuard(on){ if(!needEdit())return; priceGuard=!!on; persistRatios();
  let n=0; allProducts().forEach(p=>{ if(p.cost>0){ const np=priceFromRatio(p.cost,curProdRatio(p)); if(np!==p.price){p.price=np; prodEdit[p.id]=Object.assign(prodEdit[p.id]||{},{price:np}); n++;} } });
  markStorefrontDirty(); saveAll(); render(); toast("Loss-guard "+(on?"ON":"OFF")+" — "+n+" products repriced"); }
function setProdRatio(id,val){ if(!needEdit())return; const p=prod(id); if(!p||!p.cost){toast("No cost on this product");return;}
  const r=Math.max(0,Number(val)||0); prodRatios[id]=r; p.price=priceFromRatio(p.cost,r);
  prodEdit[id]=Object.assign(prodEdit[id]||{},{price:p.price}); persistRatios(); logAct("product ratio → "+r.toFixed(2)+"× ("+p.id+")"); markStorefrontDirty(); saveAll(); render(); toast(p.name.slice(0,32)+" → "+fmt(p.price)); }
function resetProdRatio(id){ if(!needEdit())return; delete prodRatios[id]; const p=prod(id);
  if(p&&p.cost){ p.price=priceFromRatio(p.cost,curCatRatio(p.catLabel)); prodEdit[id]=Object.assign(prodEdit[id]||{},{price:p.price}); }
  persistRatios(); markStorefrontDirty(); saveAll(); render(); toast("Ratio reset to category default"); }
function setCatRatio(label,val){ if(!needEdit())return; const r=Math.max(0,Number(val)||0); catRatios[label]=r; persistRatios();
  let n=0; allProducts().forEach(p=>{ if(p.catLabel===label&&p.cost>0&&!(p.id in prodRatios)){ p.price=priceFromRatio(p.cost,r); prodEdit[p.id]=Object.assign(prodEdit[p.id]||{},{price:p.price}); n++; } });
  logAct("category ratio '"+label+"' → "+r.toFixed(2)+"× ("+n+" products)"); markStorefrontDirty(); saveAll(); render(); toast("Category '"+label+"' ratio "+r.toFixed(2)+"× — "+n+" products repriced ✅"); }
function applyBulkDisc(){ if(!needEdit())return; allProducts().forEach(p=>{ productDiscounts[p.id]=10; }); markStorefrontDirty(); saveAll(); render(); toast("Editable 10% discount applied to all products"); }

function adminTeam(){
  return adminLayout(`
    <h1 style="margin-top:0">Team Members <span class="muted" style="font-size:13px">(${allTeamMembers().length} members)</span></h1>
    <div class="notice info"><b>🧑🤝‍ Roles:</b> ${Object.keys(ROLES).map(k=>`<b>${ROLES[k].label}</b>${ROLES[k].edit?"":" (read-only)"}${k==="owner"?" — full control + team":""}`).join(" · ")}.<br>Member add karein (name + password + role) — woh login par apne role ke mutabiq pages aur edits dekh sake ga.</div>
    <div class="toolbar"><button class="btn btn-emerald" onclick="openTeamModal()">➕ Add Member</button></div>
    <div class="panel" style="margin-top:2px;overflow:auto"><table>
      <tr><th>Name</th><th>Role</th><th>Access</th><th>Created</th><th style="text-align:right">Actions</th></tr>
      <tr><td><b>${esc(ADMIN_USER)}</b> <span class="pill ok">owner</span></td><td>Owner login</td><td class="muted" style="font-size:11px">full control + team</td><td class="muted">—</td><td style="text-align:right"><button class="pill info" style="border:0" onclick="setOwnerPin()">🔢 Owner 2FA</button></td></tr>
      ${allTeamMembers().map(m=>`<tr><td><b>${esc(m.name)}</b>${m.builtin?` <span class="pill info">built-in</span>`:""}</td>
        <td><select class="select" style="padding:5px;min-width:140px" onchange="setTeamRole('${m.id}',this.value)">${Object.keys(ROLES).map(r=>`<option ${m.role===r?"selected":""} value="${r}">${ROLES[r].label}</option>`).join("")}</select></td>
        <td class="muted" style="font-size:11px">${(ROLES[m.role]||{}).edit?"edit":"read-only"} · ${(ROLES[m.role]||{groups:[]}).groups.length} sections</td>
        <td class="muted">${esc((m.created||"").slice(0,10))}</td>
        <td style="text-align:right;white-space:nowrap"><button class="pill info" style="border:0" onclick="setTeamPin('${m.id}')">🔢 2FA</button> <button class="pill info" style="border:0" onclick="resetTeamPass('${m.id}')">🔑 Reset Pass</button> ${m.builtin?"":`<button class="pill bad" style="border:0" onclick="delTeamMember('${m.id}')">🗑️ Remove</button>`}</td></tr>`).join("")}
    </table></div>`,"team");
}
function openTeamModal(){ if(!needTeam())return;
  openModal(`<h3>➕ Add Team Member</h3>
    <div class="field"><label class="label">Name (login username)</label><input class="input" id="tm_name" placeholder="e.g. ali"></div>
    <div class="field"><label class="label">Password</label><input class="input" type="password" id="tm_pass" placeholder="min 4 characters"></div>
    <div class="field"><label class="label">Role</label><select class="select" id="tm_role">${Object.keys(ROLES).filter(r=>r!=="owner").map(r=>`<option value="${r}">${ROLES[r].label}</option>`).join("")}</select></div>
    <div class="field"><label class="label">2FA PIN (optional — login par password ke sath poochha jayega)</label><input class="input" id="tm_pin" placeholder="4-6 digits"></div>
    <div style="display:flex;gap:10px"><button class="btn btn-emerald" style="flex:1;justify-content:center" onclick="saveTeamMember()">Save Member</button><button class="btn btn-outline" style="flex:1;justify-content:center" onclick="closeModal()">Cancel</button></div>`);
}
function addTeamMember(name,pass,roleKey,pin){ if(!ROLES[roleKey]) return {ok:false,why:"bad role"};
  name=(name||"").trim(); if(!name) return {ok:false,why:"name required"};
  if((pass||"").length<4) return {ok:false,why:"password min 4 chars"};
  if(name.toLowerCase()===ADMIN_USER.toLowerCase() || allTeamMembers().some(m=>String(m.name).toLowerCase()===name.toLowerCase())) return {ok:false,why:"name already taken"};
  team.push({id:"tm-"+Date.now(),name:name,pass:sha256(pass),role:roleKey,pin:(pin||"")?sha256(pin):"",created:new Date().toISOString()});
  store.set("nukto.team",team); return {ok:true}; }
function saveTeamMember(){ if(!needTeam())return; const r=addTeamMember($id("tm_name").value,$id("tm_pass").value,$id("tm_role").value,$id("tm_pin").value);
  if(!r.ok){ toast(r.why); return; } closeModal(); saveAll(); render(); toast("Member added ✅ — ab woh login kar sakta hai"); }
function setTeamRole(id,roleKey){ if(!needTeam())return; const m=allTeamMembers().find(x=>x.id===id); if(m&&m.builtin){ toast("Built-in admin ka role fix hai"); return; } if(m){ m.role=roleKey; store.set("nukto.team",team); render(); toast(m.name+" → "+ROLES[roleKey].label); } }
function resetTeamPass(id){ if(!needTeam())return; const m=allTeamMembers().find(x=>x.id===id); if(!m)return;
  if(m.builtin){ toast("⚠️ Built-in admin ka password code + Supabase mein set hai — owner hi badal sakta hai"); return; } const np=prompt("New password for "+m.name+":"); if(!np||np.length<4){toast("min 4 chars");return;} m.pass=sha256(np); store.set("nukto.team",team); toast("Password updated 🔑"); }
function setTeamPin(id){ if(!needTeam())return; const m=allTeamMembers().find(x=>x.id===id); if(!m)return;
  if(m.builtin){ toast("Built-in member ke liye 2FA code-side set hoti hai"); return; } const np=prompt("2FA PIN for "+m.name+" (khali chhorein to remove):",""); if(np===null)return; m.pin=np?sha256(np):""; store.set("nukto.team",team); logAct((np?"set":"removed")+" 2FA for "+m.name); render(); toast(np?"2FA PIN set 🔢":"2FA removed"); }
function setOwnerPin(){ if(!needTeam())return; const np=prompt("Owner 2FA PIN (khali chhorein to remove):",""); if(np===null)return; store.set("nukto.ownerPin",np?sha256(np):""); logAct((np?"set":"removed")+" owner 2FA"); toast(np?"Owner 2FA set 🔢":"Owner 2FA removed"); }
function delTeamMember(id){ if(!needTeam())return; const m=allTeamMembers().find(x=>x.id===id); if(!m)return;
  if(m.builtin){ toast("Built-in admin remove nahi ho sakta"); return; } if(!confirm("Remove "+m.name+"?"))return; team=team.filter(x=>x.id!==id); store.set("nukto.team",team); saveAll(); render(); toast("Member removed"); }
function downloadCSV(name,rows){
  const csv=rows.map(r=>r.map(c=>'"'+String(c==null?"":c).replace(/"/g,'""')+'"').join(",")).join("\n");
  if(typeof Blob==="undefined"||typeof URL==="undefined"||!URL.createObjectURL) return csv;
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download=name; a.click(); return csv;
}
function exportOrdersCSV(){
  const rows=[["Order","Customer","Phone","Address","Items","Total","Payment","Pay Status","Order Status","TID","Date"]];
  orders.forEach(o=>rows.push([o.id,o.name||"",o.phone||"",(o.address||"").replace(/\s+/g," "),(o.items||[]).map(i=>i.qty+"x "+i.name).join("; "),o.total,o.pm,o.paymentStatus,o.orderStatus,o.payRef||"",o.date||""]));
  const csv=downloadCSV("mkca-orders.csv",rows); toast("📥 Orders CSV export ho gaya ("+(orders.length)+" orders)"); return csv;
}
function exportProductsCSV(){
  const rows=[["ID","Name","Category","Cost","Price","Stock"]];
  allProducts().forEach(pp=>rows.push([pp.id,pp.name,pp.catLabel,pp.cost,pp.price,pp.stock]));
  const csv=downloadCSV("mkca-products.csv",rows); toast("📥 Products CSV exported"); return csv;
}
function adminOrders(){
  const pendPay = orders.filter(o=> o.pm!=="wallet" && o.paymentStatus!=="verified");
  const pendTotal = pendPay.reduce((a,o)=>a+(o.total||0),0);
  return adminLayout(`
    <h1 style="margin-top:0">Orders</h1>
    <div class="toolbar" style="margin-bottom:10px"><button class="btn btn-emerald" onclick="exportOrdersCSV()">📥 Export Orders CSV</button></div>
    <div class="notice info"><b>✅ Payment verify karne ka mukammal tareeqa (step by step):</b>
      <ol style="margin:8px 0 0 18px;line-height:1.75">
        <li>Customer checkout par <b>EasyPaisa / JazzCash</b> chunta hai → usko aapka account number aur total dikh jata hai, phir woh <b>“I have sent the payment”</b> dabata hai → order yahan <b>pending + payment pending</b> mein aata hai.</li>
        <li>Neeche table mein <b>Pay Ref (TID)</b> ka column hai — wahi number customer ne bhara hai. <b>Proof</b> button se payment screenshot bhi dekhein (agar submit hui hai).</li>
        <li>Apne <b>EasyPaisa (${esc(settings.easypaisa)})</b> ya <b>JazzCash (${esc(settings.jazzcash)})</b> app/merchant dashboard mein <b>exact amount</b> aur <b>TID</b> match karein, aur bhejne wale ka naam customer ke naam se milayein.</li>
        <li>Sab match? <b>✔ Verify Payment</b> dabayein — payment status <b>verified</b> ho jayega. Nahi match to customer ko <b>📞 Call</b> kar ke TID lein ya ghalat order <b>cancelled</b> karein.</li>
        <li>Phir <b>Order Status</b> dropdown se order aage barhayein: <b>processing → shipped → delivered</b>. Delivery tab <b>Delivery</b> page se bhi update hoti hai.</li>
        <li><b>MK Wallet</b> se pay kiye orders khud verified hain (“auto”) — unpar kuch karne ki zaroorat nahi.</li>
      </ol>
      ${pendPay.length?`<p style="margin-top:8px"><b>⏳ Abhi ${pendPay.length} order(s) (${fmt2(pendTotal)}) payment verify hone ke intezaar mein hain.</b></p>`:`<p style="margin-top:8px" class="muted">Abhi koi payment verify hone ke intezaar mein nahi.</p>`}
    </div>
    <div class="panel" style="margin-top:14px;overflow:auto"><table>
      <tr><th>Order</th><th>Customer</th><th>Phone</th><th>Address</th><th>Items</th><th>Total</th><th>Payment</th><th>Pay Ref (TID)</th><th>Proof</th><th>Pay Status</th><th>Verify</th><th>Order Status</th><th>Date</th></tr>
      ${orders.length?orders.map(o=>`<tr><td><b>${esc(o.id)}</b> <a class="pill ok" style="border:0;text-decoration:none" target="_blank" href="${waLink(o,'Salaam! Aapka order '+o.id+' ab '+o.orderStatus+' hai. — '+settings.storeName)}" title="WhatsApp customer">📲</a></td>
      <td>${esc(o.deliveryName||"—")}<div class="muted" style="font-size:11px">${esc(o.userEmail||"")}</div></td>
      <td style="white-space:nowrap">${esc(prettyPhone(o.deliveryPhone||""))}<br><a class="pill info" style="border:0" href="tel:${esc(normalizePhone(o.deliveryPhone)||"")}">📞 Call</a></td>
      <td class="muted" style="max-width:200px">${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}</td>
      <td>${o.items.reduce((a,i)=>a+i.qty,0)}</td><td><b>${fmt2(o.total)}</b></td><td>${esc(o.pm)}</td>
      <td class="muted"><code>${esc(o.payRef||"—")}</code></td>
      <td>${o.payProofId?`<button class="pill info" style="border:0" onclick="viewProof('${esc(o.payProofId)}')">🖼</button>`:`<span class="muted">—</span>`}</td>
      <td><span class="pill ${o.paymentStatus==="verified"?"ok":"pend"}">${esc(o.paymentStatus||"pending")}</span></td>
      <td>${o.pm==="wallet"?'<span class="pill ok" style="border:0">auto</span>':(o.paymentStatus==="verified"?'<span class="pill ok" style="border:0">✓ done</span>':`<button class="pill ok" style="border:0" onclick="verifyPayment('${o.id}')">✔ Verify Payment</button>`)}</td>
      <td><select class="select" style="padding:5px" onchange="setOrderStatus('${o.id}',this.value)">${["pending","processing","shipped","delivered","cancelled"].map(s=>`<option ${o.orderStatus===s?"selected":""}>${s}</option>`).join("")}</select></td><td>${esc(o.date||"")}</td></tr>`).join(""):"<tr><td colspan=13 class='muted'>No orders yet.</td></tr>"}
    </table></div>`,"orders");
}
function adminComplaints(){
  return adminLayout(`
    <h1 style="margin-top:0">Complaints ⚠️</h1>
    <div class="notice info"><b>Customer ne Account → Complaint se masla bheja hai.</b> Customer ko email/call par reply karein, phir status <b>Resolved</b> ya <b>Closed</b> karein.</div>
    <div class="panel" style="margin-top:14px;overflow:auto"><table>
      <tr><th>ID</th><th>Customer</th><th>Order</th><th>Subject</th><th>Details</th><th>Status</th><th>Date</th><th style="text-align:right">Actions</th></tr>
      ${complaints.length?complaints.map(c=>`<tr><td><b>${c.id}</b></td><td>${esc(c.userName||"—")}<div class="muted" style="font-size:11px">${esc(c.userEmail||"")}</div></td><td>${esc(c.orderId||"—")}</td><td>${esc(c.subject)}</td><td class="muted" style="max-width:220px">${esc(c.msg)}</td><td><span class="pill ${c.status==="resolved"?"ok":c.status==="closed"?"bad":"pend"}">${c.status}</span></td><td>${c.date}</td><td style="text-align:right;white-space:nowrap"><button class="pill ok" style="border:0" onclick="setComplaint('${c.id}','resolved')">Resolve</button> <button class="pill info" style="border:0" onclick="setComplaint('${c.id}','closed')">Close</button></td></tr>`).join(""):"<tr><td colspan=8 class='muted'>No complaints yet.</td></tr>"}
    </table></div>`,"complaints");
}
function setComplaint(id,s){ const c=complaints.find(x=>x.id===id); if(c)c.status=s; saveAll(); render(); toast("Complaint "+id+" → "+s); }
function restockItems(o){ (o.items||[]).forEach(i=>{ const pr=prod(i.id); if(pr) pr.stock=(pr.stock||0)+(i.qty||1); }); }
/* Legal moves between states. Legacy values (processing/shipped/delivered) are
   accepted too so older orders keep working. Everything else is refused with a
   toast — an order can never silently jump from RECEIVED back to PENDING. */
const ORDER_FLOW={
  pending:    ["confirmed","cancelled","error"],
  confirmed:  ["in_transit","delayed","error","damaged","received","cancelled"],
  in_transit: ["received","delayed","error","damaged","returned","cancelled"],
  delayed:    ["in_transit","received","error","damaged","cancelled","returned"],
  error:      ["confirmed","in_transit","cancelled","returned","damaged"],
  damaged:    ["returned","cancelled","refunded"],
  received:   ["returned"],
  cancelled:  [],
  returned:   ["refunded"],
  refunded:   [],
  processing: ["confirmed","in_transit","shipped","delivered","received","cancelled","returned"],
  shipped:    ["received","delivered","returned","delayed","error","damaged"],
  delivered:  ["returned"]
};
const ADMIN_STATUS_OPTIONS=["pending","confirmed","in_transit","delayed","error","damaged","received","cancelled","returned"];
const ADMIN_DELIVERY_OPTIONS=["pending","dispatched","in_transit","delivered","delay","error","damaged","received"];
function setOrderStatus(id,s){
  const o=orders.find(x=>x.id===id);
  if(!o) return;
  if(!needEdit()) return;
  s=String(s||"").toLowerCase();
  const prev=o.orderStatus||"pending";
  if(prev===s) return;
  const allowed=ORDER_FLOW[prev]||ORDER_FLOW[orderState({orderStatus:prev})]||[];
  if(!allowed.includes(s)){ toast("Not allowed: "+prev+" → "+s); render(); return; }
  logAct("order "+id+" → "+s+" (was "+prev+") by "+(session?session.name:"admin"));
  o.orderStatus=s;
  o.statusHistory=o.statusHistory||[];
  o.statusHistory.push({state:s, at:new Date().toISOString(), by:(session?session.name:"admin")});
  if(s==="confirmed" && !o.confirmedAt){ o.confirmedAt=new Date().toISOString().slice(0,10); }
  if(s==="received"){ o.deliveryStatus="received"; o.etaDate=o.etaDate||new Date().toISOString().slice(0,10); }
  if((s==="cancelled"||s==="returned")&&prev!=="cancelled"&&prev!=="returned"){ restockItems(o); logAct("stock restored for "+id); }
  notifyCustomer(o, stateMessage(o, s));
  saveAll(); pushCloudOrder(o); render();
  toast("Order "+id+" → "+stateLabel(o)+" · customer notified 🔔");
}
/* The exact words a customer receives on every state change. */
function stateMessage(o,s){
  const n=esc(settings.storeName);
  const d=o&&o.etaDays?` Delivery ${o.etaDays} din mein expected hai.`:"";
  switch(s){
    case "confirmed": return "✅ Aapka order "+o.id+" CONFIRM ho gaya (advance payment verify ho gayi)."+d+" — "+settings.storeName;
    case "in_transit": return "🚚 Order "+o.id+" raaste mein hai (ON THE WAY)."+d+" — "+settings.storeName;
    case "delayed": return "⏳ Order "+o.id+" DELAY par hai — team jald update degi. — "+settings.storeName;
    case "error": return "⚠️ Order "+o.id+" mein ERROR aaya hai — support se rabta karein. — "+settings.storeName;
    case "damaged": return "📦 Order "+o.id+" damaged report hua — return/refund ke liye support se baat karein. — "+settings.storeName;
    case "received": return "🎉 Order "+o.id+" RECEIVE ho gaya — shukriya! — "+settings.storeName;
    case "cancelled": return "❌ Order "+o.id+" cancel kar diya gaya. — "+settings.storeName;
    default: return "Salaam! Aapka order "+o.id+" ab ["+stateLabel(o)+"] stage par hai. — "+settings.storeName;
  }
}
/* ---------- COD advance: admin marks the 20% as received, then CONFIRMS ---------- */
function markAdvancePaid(id){
  if(!needEdit()) return;
  const o=orders.find(x=>x.id===id); if(!o) return;
  o.advanceStatus="paid";
  o.advancePaidAt=new Date().toISOString().slice(0,10);
  logAct("advance ("+(o.advancePercent||codAdvancePct())+"%) marked PAID for "+id+" by "+(session?session.name:"admin"));
  saveAll(); pushCloudOrder(o); render();
  toast("💰 Advance received — ab CONFIRM karein ✅");
}
function confirmCodOrderAdmin(id){
  if(!needEdit()) return;
  const o=orders.find(x=>x.id===id); if(!o) return;
  if(o.advanceStatus!=="paid"){
    toast("Pehle "+(o.advancePercent||codAdvancePct())+"% advance ko PAID mark karein ❌");
    return;
  }
  if(orderState(o)!=="pending"){ toast("Order already "+stateLabel(o)); return; }
  o.orderStatus="confirmed";
  o.confirmedAt=new Date().toISOString().slice(0,10);
  o.statusHistory=(o.statusHistory||[]).concat([{state:"confirmed",at:new Date().toISOString(),by:(session?session.name:"admin")}]);
  logAct("COD order "+id+" CONFIRMED (advance paid) by "+(session?session.name:"admin"));
  notifyCustomer(o, stateMessage(o,"confirmed"));
  saveAll(); pushCloudOrder(o); render();
  toast("✅ Order "+id+" CONFIRMED — ab delivery days set karein");
}
/* Admin sets the delivery timeline: "kitne din mein delivery hogi?" → countdown
   for the customer that drops by one every day. */
function setOrderTimeline(id){
  if(!needEdit()) return;
  const o=orders.find(x=>x.id===id); if(!o) return;
  const cur=o.etaDays||3;
  const raw=prompt("Kitne din mein delivery ho jayegi? (1-60)", String(cur));
  if(raw===null) return;
  const days=Math.max(1,Math.min(60,Number(String(raw).trim())||0));
  if(!days){ toast("1 se 60 ke beech din likhein"); return; }
  const eta=setOrderEtaDays(o,days);
  if(orderState(o)==="confirmed") o.orderStatus="in_transit";
  o.statusNote="";
  logAct("delivery timeline for "+id+" → "+days+" days (ETA "+eta+") by "+(session?session.name:"admin"));
  notifyCustomer(o,"🚚 Order "+id+" ki delivery "+days+" din mein expected hai (ETA "+eta+"). Roz countdown kam hota jayega. — "+settings.storeName);
  saveAll(); pushCloudOrder(o); render();
  toast("⏱ "+days+" din set — customer ko "+eta+" tak countdown dikhega");
}
function setOrderNote(id){
  if(!needEdit()) return;
  const o=orders.find(x=>x.id===id); if(!o) return;
  const n=prompt("Customer ke liye note (DELAY / ERROR / DAMAGED ki waja):", o.statusNote||"");
  if(n===null) return;
  o.statusNote=String(n).slice(0,240);
  saveAll(); pushCloudOrder(o); render();
  toast("Note saved 📝");
}
function verifyPayment(id){
  const o=orders.find(x=>x.id===id); if(!o)return;
  if(!needEdit()) return;
  logAct("verified payment "+id);
  o.paymentStatus="verified";
  if(o.pm==="cod"){ o.advanceStatus="paid"; o.advancePaidAt=new Date().toISOString().slice(0,10); }
  notifyCustomer(o,"✅ Payment verify ho gayi — order "+id+" process ho raha hai. — "+settings.storeName);
  saveAll(); pushCloudOrder(o); render();
  toast("Payment verified ✅ Order "+id);
}
function adminOrders(){
  const pendPay = orders.filter(o=> o.pm!=="wallet" && o.paymentStatus!=="verified" && o.pm!=="cod");
  const pendTotal = pendPay.reduce((a,o)=>a+(o.total||0),0);
  const codWaiting = orders.filter(o=> o.pm==="cod" && orderState(o)==="pending");
  const codWaitingAmt = codWaiting.reduce((a,o)=>a+(Number(o.advanceAmount)||0),0);
  const running = orders.filter(o=> ["confirmed","in_transit","delayed"].indexOf(orderState(o))>=0);
  return adminLayout(`
    <h1 style="margin-top:0">Orders</h1>
    <div class="toolbar" style="margin-bottom:10px"><button class="btn btn-emerald" onclick="exportOrdersCSV()">📥 Export Orders CSV</button>
      <span class="pill pend">${codWaiting.length} COD order advance ke intezaar mein · ${fmt2(codWaitingAmt)}</span>
      <span class="pill info">${running.length} orders timeline par chal rahe hain</span></div>
    <div class="notice warn"><b>🚚 Cash on Delivery (COD) ka poora flow — step by step:</b>
      <ol style="margin:8px 0 0 18px;line-height:1.75">
        <li>Customer checkout par <b>Cash on Delivery</b> chunta hai → order <b>PENDING</b> banta hai aur customer ko order page par <b>PENDING</b> dikhta hai.</li>
        <li>Customer <b>${codAdvancePct()}% advance</b> (Rs. amount us order ke <b>Advance</b> column mein hai) EasyPaisa / JazzCash par bhejta hai, TID + screenshot yahan aata hai.</li>
        <li>Aap payment apne account mein dekh kar <b>💰 Advance Paid</b> dabayein — phir <b>✅ Confirm</b> se order <b>PENDING → CONFIRMED</b>. <b>Without advance — no confirmation.</b></li>
        <li><b>⏱ Days</b> button se poochein "kitne din mein delivery hogi?" — jaise 5 din select kiye to customer ko <b>5 days</b> dikhega aur roz <b>5 → 4 → 3</b> kam hota jayega.</li>
        <li>Masla ho to status dropdown se <b>DELAY</b>, <b>ERROR</b> ya <b>DAMAGED (order kharab tha)</b> — aur delivery mukammal hone par <b>ORDER RECEIVED</b>.</li>
        <li>ETA nikal jaye aur order abhi bhi chal raha ho to woh <b>khud DELAY</b> par chala jata hai.</li>
      </ol>
      ${codWaiting.length?`<p style="margin-top:8px"><b>⏳ Abhi ${codWaiting.length} COD order(s) ${fmt2(codWaitingAmt)} advance ke intezaar mein PENDING hain.</b></p>`:`<p style="margin-top:8px" class="muted">Koi COD order advance ke intezaar mein nahi.</p>`}
    </div>
    <div class="notice info"><b>💳 Advance Payment (EasyPaisa / JazzCash / Wallet) verify karne ka tareeqa:</b>
      <ol style="margin:8px 0 0 18px;line-height:1.75">
        <li><b>Pay Ref (TID)</b> column mein customer ka diya hua number hai; <b>Proof</b> se screenshot dekhein.</li>
        <li>Apne <b>easypaisa (${esc(settings.easypaisa)})</b> / <b>JazzCash (${esc(settings.jazzcash)})</b> mein exact amount + naam match karein.</li>
        <li>Match? <b>✔ Verify</b> dabayein. Nahi match? 📞 Call kar ke TID lein ya order <b>cancelled</b> karein.</li>
        <li>${esc(WALLET_NAME)} se pay kiye orders khud verified hain ("auto").</li>
      </ol>
      ${pendPay.length?`<p style="margin-top:6px"><b>⏳ ${pendPay.length} order(s) (${fmt2(pendTotal)}) verify hone ke intezaar mein.</b></p>`:""}
    </div>
    <div class="panel" style="margin-top:14px;overflow:auto"><table>
      <tr><th>Order</th><th>Customer</th><th>Phone / Email</th><th>Address</th><th>Items</th><th>Total</th><th>Payment</th>
          <th>Advance (COD)</th><th>Pay Ref</th><th>Proof</th><th>Status</th><th>Timeline</th><th>Actions</th><th>Date</th></tr>
      ${orders.length?orders.map(o=>{const st=orderState(o);const isCod=o.pm==="cod";const dLeft=orderEtaDays(o);return `<tr>
      <td><b>${esc(o.id)}</b> <a class="pill ok" style="border:0;text-decoration:none" target="_blank" rel="noopener" href="${waLink(o,'Salaam! Aapka order '+o.id+' ab '+stateLabel(o)+' hai. — '+settings.storeName)}" title="WhatsApp customer">📲</a></td>
      <td>${esc(o.deliveryName||"—")}</td>
      <td style="white-space:nowrap">${esc(prettyPhone(o.deliveryPhone||""))}<br><span class="muted" style="font-size:11px">${esc(o.userEmail||"")}</span><br><a class="pill info" style="border:0" href="tel:${esc(normalizePhone(o.deliveryPhone)||"")}">📞 Call</a></td>
      <td class="muted" style="max-width:210px">${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}${o.deliveryProvince?", "+esc(o.deliveryProvince):""}<br><span style="font-size:11px">🚚 ${esc(o.deliveryZone||zoneLabelFor(o.deliveryCity,o.deliveryProvince))} · ${fmt(o.deliveryFee||0)}</span></td>
      <td>${(o.items||[]).reduce((a,i)=>a+(i.qty||1),0)}<div class="muted" style="font-size:10.5px;max-width:150px">${(o.items||[]).map(i=>i.qty+"× "+esc(decodeHTML(String(i.name||(prod(i.id)||{}).name||"")).slice(0,22))).join(", ")}</div></td>
      <td><b>${fmt2(o.total)}</b></td>
      <td>${isCod?`<span class="pill pend">COD</span>`:`<span class="pill ${o.paymentStatus==="verified"?"ok":"pend"}">${esc(o.pm)}</span>`}
          <div class="muted" style="font-size:11px">${esc(o.paymentStatus||"pending")}</div></td>
      <td>${isCod?`<b>${o.advancePercent||codAdvancePct()}%</b> · ${fmt2(o.advanceAmount||0)}<br>
          <span class="pill ${o.advanceStatus==="paid"?"ok":o.advanceStatus==="claimed"?"info":"pend"}">${esc(o.advanceStatus||"unpaid")}</span><br>
          <span class="muted" style="font-size:11px">due on delivery: ${fmt2(o.dueOnDelivery||0)}</span>`:`<span class="muted">—</span>`}</td>
      <td class="muted"><code>${esc(o.payRef||o.advanceRef||"—")}</code></td>
      <td>${o.payProofId?`<button class="pill info" style="border:0" onclick="viewProof('${esc(o.payProofId)}')">🖼 Proof</button>`:`<span class="muted">—</span>`}</td>
      <td>${stateChip(o)}<br><select class="select" style="padding:5px;margin-top:4px" onchange="setOrderStatus('${esc(o.id)}',this.value)">${ADMIN_STATUS_OPTIONS.map(x=>`<option value="${x}" ${st===x||(o.orderStatus===x)?"selected":""}>${x}</option>`).join("")}</select></td>
      <td style="white-space:nowrap">${o.etaDate?`<b>${dLeft!=null&&dLeft<0?"LATE":Math.max(0,dLeft)} din</b><div class="muted" style="font-size:11px">ETA ${esc(o.etaDate)} · ${esc(o.etaDays||0)}d set</div>`:`<span class="muted" style="font-size:11px">days set nahi</span>`}</td>
      <td style="white-space:nowrap">
        ${isCod&&o.advanceStatus!=="paid"?`<button class="pill ok" style="border:0" onclick="markAdvancePaid('${esc(o.id)}')">💰 Advance Paid</button>`:""}
        ${isCod&&st==="pending"?`<button class="pill ok" style="border:0" onclick="confirmCodOrderAdmin('${esc(o.id)}')">✅ Confirm</button>`:""}
        ${!isCod&&o.paymentStatus!=="verified"&&o.pm!=="wallet"?`<button class="pill ok" style="border:0" onclick="verifyPayment('${esc(o.id)}')">✔ Verify</button>`:""}
        <button class="pill info" style="border:0" onclick="setOrderTimeline('${esc(o.id)}')">⏱ Days</button>
        <button class="pill info" style="border:0" onclick="setOrderNote('${esc(o.id)}')">📝 Note</button>
      </td>
      <td>${esc(o.date||"")}</td></tr>`;}).join(""):"<tr><td colspan=14 class='muted'>No orders yet.</td></tr>"}
    </table></div>`,"orders");
}
function adminDelivery(){
  const zones=deliveryZones();
  const running=orders.filter(o=>["confirmed","in_transit","delayed"].indexOf(orderState(o))>=0);
  return adminLayout(`
    <h1 style="margin-top:0">Delivery &amp; Courier</h1>
    <div class="notice info"><b>🚚 Abhi har order par flat Rs.199 delivery hai</b> (owner, 2026-12-22) — COD ho ya Easypaisa/JazzCash advance, charge ek jaisa. Neeche wali zone list ki saari fees is liye 199 hain.
      Baad mein per-city charges ki list aayegi to yahin zone fees badal dein — wahi order mein save hoga. Koi zone match na ho to <b>default ${fmt(settings.deliveryFee)}</b> lagta hai.</div>
    <div class="panel" style="margin-bottom:14px">
      <h3 style="margin-top:0">Default charge &amp; COD rules</h3>
      <div class="toolbar" style="margin-bottom:10px">
        <label style="font-size:13px">Default fee (Rs.)</label><input class="input" type="number" id="dv_fee" style="max-width:110px" value="${settings.deliveryFee}">
        <label style="font-size:13px">Free above (Rs.)</label><input class="input" type="number" id="dv_free" style="max-width:130px" value="${settings.deliveryFreeAbove||0}">
        <label style="font-size:13px">COD advance %</label><input class="input" type="number" id="dv_adv" min="0" max="90" style="max-width:90px" value="${codAdvancePct()}">
        <label style="font-size:13px"><input type="checkbox" id="dv_cod" ${settings.codEnabled!==false?"checked":""}> COD enabled</label>
        <button class="btn btn-emerald" onclick="saveDeliveryFee()">💾 Save</button>
      </div>
      <div class="muted" style="font-size:12.5px">COD advance % wahi number hai jo checkout par customer ko dikhta hai ("${codAdvancePct()}% advance payment zaroori hai").</div>
    </div>
    <div class="panel" style="margin-bottom:14px;overflow:auto">
      <h3 style="margin-top:0">Zone rates (city / province wise)</h3>
      <table><tr><th>Zone</th><th>Cities (comma separated)</th><th>Province(s)</th><th style="width:110px">Fee (Rs.)</th></tr>
      ${zones.map((z,i)=>`<tr>
        <td><input class="input" style="padding:5px;min-width:150px" value="${esc(z.label||"")}" onchange="editZone(${i},'label',this.value)"></td>
        <td><input class="input" style="padding:5px;width:100%;min-width:220px" value="${esc(z.cities||"")}" onchange="editZone(${i},'cities',this.value)"></td>
        <td><input class="input" style="padding:5px;min-width:150px" value="${esc(z.province||"")}" onchange="editZone(${i},'province',this.value)"></td>
        <td><input class="input" type="number" style="padding:5px" value="${Number(z.fee)||0}" onchange="editZone(${i},'fee',Number(this.value))"></td></tr>`).join("")}
      </table>
      <div class="toolbar" style="margin-top:10px">
        <button class="btn btn-outline" onclick="addZone()">➕ Add zone</button>
        <button class="btn btn-outline" onclick="resetZones()">↺ Default zones restore</button>
        <span class="muted" style="font-size:12px">Test: ${esc(zoneLabelFor("Lahore","Punjab"))} → ${fmt(deliveryFeeFor("Lahore","Punjab"))} · Karachi → ${fmt(deliveryFeeFor("Karachi","Sindh"))} · Quetta → ${fmt(deliveryFeeFor("Quetta","Balochistan"))}</span>
      </div>
    </div>
    <div class="panel" style="overflow:auto"><table>
      <tr><th>Order</th><th>Customer</th><th>Phone</th><th>Delivery Address / Zone</th><th>Items</th><th>State</th><th>Timeline</th><th>Actions</th></tr>
      ${orders.length?orders.map(o=>{const dLeft=orderEtaDays(o);return `<tr><td><b>${esc(o.id)}</b></td>
      <td>${esc(o.deliveryName||"—")}</td>
      <td>${esc(prettyPhone(o.deliveryPhone)||"—")}</td>
      <td class="muted" style="max-width:260px">${esc(o.deliveryAddress||"—")}${o.deliveryCity?", "+esc(o.deliveryCity):""}${o.deliveryProvince?", "+esc(o.deliveryProvince):""}${o.deliveryNote?"<br><span style='font-size:11px'>📝 "+esc(o.deliveryNote)+"</span>":""}
        <br><span style="font-size:11px">🚚 ${esc(o.deliveryZone||zoneLabelFor(o.deliveryCity,o.deliveryProvince))} · ${fmt(o.deliveryFee||0)}</span></td>
      <td>${(o.items||[]).reduce((a,i)=>a+(i.qty||1),0)}</td>
      <td>${stateChip(o)}<br><select class="select" style="padding:5px;margin-top:4px" onchange="setDeliveryStatus('${esc(o.id)}',this.value)">${ADMIN_DELIVERY_OPTIONS.map(x=>`<option value="${x}" ${String(o.deliveryStatus||"").toLowerCase()===x?"selected":""}>${x}</option>`).join("")}</select></td>
      <td style="white-space:nowrap">${o.etaDate?`<b>${dLeft!=null&&dLeft<0?"LATE":Math.max(0,dLeft)} din baqi</b><div class="muted" style="font-size:11px">ETA ${esc(o.etaDate)}</div>`:`<span class="muted" style="font-size:11px">set nahi</span>`}</td>
      <td style="white-space:nowrap"><button class="pill info" style="border:0" onclick="setOrderTimeline('${esc(o.id)}')">⏱ Days</button>
        <button class="pill info" style="border:0" onclick="setOrderNote('${esc(o.id)}')">📝</button>
        <a class="pill info" style="border:0;text-decoration:none" href="tel:${esc(normalizePhone(o.deliveryPhone)||settings.phone)}">📞</a>
        <a class="pill ok" style="border:0;text-decoration:none" target="_blank" rel="noopener" href="${waLink(o,'Salaam! Order '+o.id+' ki delivery update: '+stateLabel(o)+'. — '+settings.storeName)}">📲</a></td></tr>`;}).join(""):"<tr><td colspan=8 class='muted'>No orders yet.</td></tr>"}
    </table></div>
    <div class="muted" style="margin-top:10px;font-size:12.5px">Timeline par ${running.length} order(s) chal rahe hain — ETA nikalne par woh khud <b>DELAY</b> ho jaate hain.</div>`,"delivery");
}
function saveDeliveryFee(){
  if(!needEdit())return;
  /* A blank box means "leave it alone" — never overwrite a good setting with 0. */
  const num=(id,fb)=>{ const e=$id(id); const v=e?String(e.value==null?"":e.value).trim():"";
    if(v==="")return fb; const n=Number(v); return isFinite(n)?Math.max(0,Math.round(n)):fb; };
  settings.deliveryFee=num("dv_fee",Number(settings.deliveryFee)||0);
  settings.deliveryFreeAbove=num("dv_free",Number(settings.deliveryFreeAbove)||0);
  settings.codAdvancePct=Math.max(0,Math.min(90,num("dv_adv",codAdvancePct())));
  const cod=$id("dv_cod"); if(cod) settings.codEnabled=!!cod.checked;
  logAct("delivery fee → Rs. "+settings.deliveryFee+" (free above "+settings.deliveryFreeAbove+"), COD advance "+codAdvancePct()+"%, COD "+(settings.codEnabled!==false?"on":"off"));
  markStorefrontDirty(); saveAll(); render();
  toast("Delivery settings updated ✅");
}
/* zone editing — zones live in settings so they sync to every device */
function _zonesWritable(){
  if(!Array.isArray(settings.deliveryZones) || !settings.deliveryZones.length){
    settings.deliveryZones = DEFAULT_DELIVERY_ZONES.map(z=>Object.assign({},z));
  }
  return settings.deliveryZones;
}
function editZone(i,field,val){
  if(!needEdit())return;
  const z=_zonesWritable()[i]; if(!z) return;
  z[field]= (field==="fee") ? Math.max(0,Math.round(Number(val)||0)) : String(val==null?"":val);
  logAct("delivery zone "+(z.label||i)+" "+field+" → "+z[field]);
  markStorefrontDirty(); saveAll(); render();
}
function addZone(){
  if(!needEdit())return;
  const z=_zonesWritable();
  z.push({id:"z-"+Date.now().toString(36), label:"New zone", cities:"", province:"", fee:Number(settings.deliveryFee)||199});
  saveAll(); render(); toast("Zone added — cities/fee bharein ✅");
}
function resetZones(){
  if(!needEdit())return;
  if(!confirm("Default city/province zones restore karein?"))return;
  settings.deliveryZones = DEFAULT_DELIVERY_ZONES.map(z=>Object.assign({},z));
  logAct("delivery zones reset to defaults");
  markStorefrontDirty(); saveAll(); render(); toast("Default zones restored ↺");
}
function setDeliveryStatus(id,s){
  const o=orders.find(x=>x.id===id);
  if(!o) return;
  if(!needEdit()) return;
  s=String(s||"").toLowerCase();
  logAct("delivery "+id+" → "+s);
  o.deliveryStatus=s;
  // delivery states that mirror an order state keep both columns in step
  const mirror={delivered:"received", received:"received", delay:"delayed", error:"error", damaged:"damaged"};
  if(mirror[s] && orderState(o)!==mirror[s]){
    const prev=o.orderStatus;
    const allowed=ORDER_FLOW[prev]||[];
    if(allowed.includes(mirror[s])){ o.orderStatus=mirror[s]; if(mirror[s]==="received") o.etaDate=o.etaDate||new Date().toISOString().slice(0,10); }
  }
  if(s==="dispatched" && orderState(o)==="confirmed") o.orderStatus="in_transit";
  notifyCustomer(o,"📦 Delivery update: order "+id+" ab ["+s.replace(/_/g," ")+"] hai."+(o.etaDate?" ETA "+o.etaDate+".":"")+" — "+settings.storeName);
  saveAll(); pushCloudOrder(o); render();
  toast("Delivery "+id+" → "+s+" · customer notified 🔔");
}
function adminReviews(){
  const rows=[];
  Object.entries(store.get("nukto.userReviews", {})).forEach(([pid,list])=>{ (list||[]).forEach(r=>rows.push({pid:pid,name:r.name,rating:r.rating,date:r.date||"",text:r.text,src:"local"})); });
  cloudReviews.forEach(r=>rows.push({pid:r.product_id,name:r.user_name,rating:r.rating,date:(r.created_at||"").slice(0,10),text:r.text,src:"cloud"}));
  rows.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  return adminLayout(`
    <h1 style="margin-top:0">Reviews Moderation <span class="muted" style="font-size:13px">(${rows.length} customer reviews)</span></h1>
    <div class="notice info">Customer reviews yahan moderate karein — <b>Hide</b> se review storefront se hat jata hai (dobara Show kar sakte hain). Seeded demo reviews hamesha rehte hain.</div>
    <div class="panel" style="margin-top:2px;overflow:auto"><table>
      <tr><th>Product</th><th>Customer</th><th>★</th><th>Review</th><th>Date</th><th>Src</th><th style="text-align:right">Action</th></tr>
      ${rows.slice(0,120).map(r=>{const key=r.pid+"|"+r.name+"|"+r.date; const hid=reviewMod[key]==="hidden"; const pr=prod(r.pid); return `<tr style="${hid?"opacity:.45":""}">
        <td class="line-clamp2" style="max-width:200px">${pr?esc(pr.name):esc(r.pid)}</td><td><b>${esc(r.name)}</b></td><td>${r.rating}★</td>
        <td class="line-clamp2" style="max-width:260px">${esc(r.text||"")}</td><td class="muted">${esc(r.date)}</td><td><span class="pill ${r.src==="cloud"?"info":"ok"}">${r.src}</span></td>
        <td style="text-align:right"><button class="pill ${hid?"ok":"bad"}" style="border:0" onclick="toggleReviewHide('${esc(key).replace(/'/g,"\\'")}')">${hid?"👁 Show":" Hide"}</button></td></tr>`;}).join("")||"<tr><td colspan=7 class='muted'>Abhi koi customer review nahi.</td></tr>"}
    </table></div>`,"reviews");
}
function adminWallet(){
  const pendDep=txns.filter(t=>t.type==="deposit"&&t.status==="pending").slice().sort((a,b)=>String(a.date||"").localeCompare(String(b.date||"")));
  const doneDep=txns.filter(t=>t.type==="deposit"&&t.status!=="pending").slice(0,25);
  return adminLayout(`
    <h1 style="margin-top:0">Wallet / Top-ups</h1>
    <div class="notice info"><b>💳 Top-up verify karne ka tareeqa (step by step):</b><br>
      1. Customer ne <b>Wallet → Top Up</b> se amount bheja aur <b>Transaction ID (TID)</b> + screenshot submit ki.<br>
      2. Neeche <b>Pending Top-ups</b> mein us ka <b>naam, phone, email, amount, method aur TID</b> likha hai — <b>View proof</b> se screenshot dekhein.<br>
      3. Apne <b>EasyPaisa (${esc(settings.easypaisa)})</b> ya <b>JazzCash (${esc(settings.jazzcash)})</b> account/statement mein woh TID aur <b>exact amount</b> dhoondein.<br>
      4. Sender ka naam aur number match karein. Match ho gaya to <b>✔ Approve</b> dabayein — us user ka wallet balance <b>foran</b> barh jaata hai aur uski transaction history mein "deposit approved" likha aa jaata hai.<br>
      5. Paisa nahi mila / TID ghalat hai to <b>✖ Reject</b> dabayein aur customer ko call/SMS kar dein.<br>
      <span class="muted">Balance kabhi haath se edit na karein — approve/reject hi ledger hai (warna reconcileWallet usay wapis theek kar deta hai).</span></div>
    <div class="panel" style="margin-top:14px"><h3>⏳ Pending Top-ups <span class="muted" style="font-size:12px">(${pendDep.length})</span></h3>
      ${pendDep.length?`<div style="overflow:auto"><table>
        <tr><th>Customer</th><th>Contact</th><th style="text-align:right">Amount</th><th>Method</th><th>Transaction ID</th><th>Proof</th><th>Date</th><th style="text-align:right">Actions</th></tr>
        ${pendDep.map(t=>`<tr>
          <td><b>${esc(t.userName||"—")}</b><div class="muted" style="font-size:11px">${esc(t.userId||"no account link")}</div></td>
          <td class="muted">${esc(prettyPhone(t.userPhone||""))}<br><span style="font-size:11px">${esc(t.userEmail||"—")}</span></td>
          <td style="text-align:right"><b>${fmt2(t.amount)}</b></td>
          <td>${esc(t.method||"—")}</td>
          <td><code>${esc(t.ref||"—")}</code></td>
          <td>${t.has_proof?`<button class="pill info" style="border:0" onclick="viewProof('${t.id}')">🖼 View proof</button>`:`<span class="muted" style="font-size:11px">no file</span>`}</td>
          <td>${esc(t.date||"—")}</td>
          <td style="text-align:right;white-space:nowrap"><button class="pill ok" style="border:0" onclick="approveTxn('${t.id}')">✔ Approve</button> <button class="pill bad" style="border:0" onclick="rejectTxn('${t.id}')">✖ Reject</button></td>
        </tr>`).join("")}
      </table></div>`:`<p class="muted">Koi pending top-up nahi.</p>`}
    </div>
    <div class="panel" style="margin-top:16px"><h3>📒 Recent Top-up Decisions</h3>
      ${doneDep.length?`<div style="overflow:auto"><table><tr><th>Customer</th><th style="text-align:right">Amount</th><th>Method</th><th>TID</th><th>Status</th><th>Date</th></tr>${doneDep.map(t=>`<tr><td>${esc(t.userName||"—")}</td><td style="text-align:right">${fmt2(t.amount)}</td><td>${esc(t.method||"—")}</td><td class="muted"><code>${esc(t.ref||"—")}</code></td><td><span class="pill ${t.status==="approved"?"ok":"bad"}">${esc(t.status)}</span></td><td>${esc(t.date||"—")}</td></tr>`).join("")}</table></div>`:`<p class="muted">Abhi tak koi decision nahi.</p>`}
    </div>
    <div class="notice warn" style="margin-top:16px"><b>Withdrawal:</b> is store mein withdrawal ki sahulat nahi hai — customer sirf top-up kar ke shopping karta hai.</div>`,"wallet");
}
function approveTxn(id){
  const t=txns.find(x=>x.id===id); if(!t) return;
  if(t.status==="approved"){ toast("Already approved"); return; }
  if(!t.userId){ toast("This request has no linked account — ask the customer to submit it again after logging in"); return; }
  t.status="approved"; t.approvedOn=new Date().toISOString().slice(0,10);
  const bal=reconcileUserBalance(t.userId);
  saveAll(); pushCloud(false); render();
  toast("Approved — "+fmt2(t.amount)+" added to "+(t.userName||"customer")+" (balance "+fmt2(bal||0)+") ✅");
}
function rejectTxn(id){ const t=txns.find(x=>x.id===id); if(!t) return; if(t.status==="approved"){ toast("Already approved — cannot reject"); return; } t.status="rejected"; saveAll(); pushCloud(false); render(); toast("Rejected"); }

function adminReturns(){
  return adminLayout(`
    <h1 style="margin-top:0">Returns &amp; Refunds</h1>
    <div class="panel" style="margin-top:14px;overflow:auto"><table>
      <tr><th>Request</th><th>Order</th><th>Amount</th><th>Reason</th><th>Date</th><th>Status</th><th style="text-align:right">Actions</th></tr>
      ${returns.length?returns.map(r=>`<tr><td>${r.id}</td><td>${r.orderId}</td><td>${fmt2(r.amount)}</td><td style="max-width:180px">${esc(r.reason)}</td><td>${r.date}</td><td><span class="pill ${r.status==="approved"?"ok":r.status==="rejected"?"bad":"pend"}">${r.status}</span></td><td style="text-align:right">${r.status==="pending"?`<button class="pill ok" style="border:0" onclick="approveReturn('${r.id}')">Approve</button> <button class="pill bad" style="border:0" onclick="rejectReturn('${r.id}')">Reject</button>`:""}</td></tr>`).join(""):"<tr><td colspan=7 class='muted'>No return requests.</td></tr>"}
    </table></div>`,"returns");
}

function adminSettings(){
  return adminLayout(`
    <h1 style="margin-top:0">Settings</h1>
    <div class="two">
      <div class="panel"><h3>🏪 Store Settings</h3>
        <div class="field"><label class="label">Store Name</label><input class="input" id="s_storeName" value="${esc(settings.storeName)}"></div>
        <div class="field"><label class="label">Support Email</label><input class="input" id="s_email" value="${esc(settings.supportEmail)}"></div>
        <div class="field"><label class="label">WhatsApp/Contact</label><input class="input" id="s_phone" value="${esc(settings.phone)}"></div>
      </div>
      <div class="panel"><h3>🚚 Delivery Settings</h3>
        <div class="field"><label class="label">Fixed Delivery Charge (PKR)</label><input class="input" type="number" id="s_deliveryFee" value="${settings.deliveryFee}"></div>
        <div class="field"><label class="label">Free Delivery Above (PKR, 0 = never)</label><input class="input" type="number" id="s_deliveryFree" value="${settings.deliveryFreeAbove}"></div>
        <div class="field"><label class="label">Delivery Note</label><input class="input" id="s_delNote" value="${esc(settings.deliveryNote)}"></div>
        <div class="field"><label class="label">Banner (Home)</label><input class="input" id="s_banner" value="${esc(settings.banner)}"></div>
      </div>
    </div>
    <div class="panel" style="margin-top:16px"><h3>💳 Payment Accounts (shown at checkout)</h3>
      <div class="grid2">
        <div class="field"><label class="label">EasyPaisa</label><input class="input" id="s_ep" value="${esc(settings.easypaisa)}"></div>
        <div class="field"><label class="label">JazzCash</label><input class="input" id="s_jc" value="${esc(settings.jazzcash)}"></div>
      </div>
      <button class="btn btn-emerald" onclick="saveAdminSettings()">💾 Save All Settings</button>
    </div>
    <div class="notice info" style="margin-top:16px"><b>💡 Security:</b> Admin password hashed hai (source mein plaintext nahi). Delivery charge checkout par auto add hota hai (subtotal − discount + delivery).</div>`,"settings");
}
function saveAdminSettings(){ logAct("updated store settings");
  settings.storeName=$id("s_storeName").value; const _tgEl=$id("s_tagline"); if(_tgEl) settings.tagline=_tgEl.value;
  settings.supportEmail=$id("s_email").value; settings.phone=$id("s_phone").value;
  settings.deliveryFee=Number($id("s_deliveryFee").value)||0;
  settings.deliveryFreeAbove=Number($id("s_deliveryFree").value)||0;
  settings.deliveryNote=$id("s_delNote").value; settings.banner=$id("s_banner").value;
  settings.easypaisa=$id("s_ep").value; settings.jazzcash=$id("s_jc").value;
  markStorefrontDirty(); saveAll(); renderHeader(); renderFooter(); render(); toast("Settings saved ✅");
}

function adminUsers(){
  return adminLayout(`<h1 style="margin-top:0">Users <span class="muted" style="font-size:14px">(${users.length})</span></h1>
    <div class="notice info"><b>Users jo signup karte hain yahan list hote hain.</b> Neeche search karein, unka status (active/blocked) aur wallet balance dekhein. Wallet top-ups admin → Wallet se process hote hain.</div>
    <div class="toolbar"><input class="input" style="max-width:260px" placeholder="🔍 Search name/username/phone..." value="${esc(adminUsers._q||"")}" oninput="adminUsers._q=this.value;debRender()"></div>
    <div class="panel" style="margin-top:2px;overflow:auto"><table>
      <tr><th>ID</th><th>Name</th><th>Username</th><th>Email</th><th>Phone</th><th>Wallet</th><th>Status</th><th>Joined</th><th style="text-align:right">Actions</th></tr>
      ${(function(){ const q=(adminUsers._q||"").toLowerCase(); let list=users; if(q) list=list.filter(u=>(u.fullName||"").toLowerCase().includes(q)||(u.username||"").toLowerCase().includes(q)||(u.phone||"").toLowerCase().includes(q)); const per=40, pg=Math.max(1,adminUsers._pg||1); const pages=Math.max(1,Math.ceil(list.length/per)); const slice=list.slice((pg-1)*per,pg*per); return slice.map(u=>`<tr><td>${esc(u.id)}</td><td>${esc(u.fullName)}</td><td>${esc(u.username)}</td><td>${esc(u.email||"—")}</td><td>${esc(prettyPhone(u.phone))}</td><td>${fmt2(u.walletBalance||0)}</td><td><span class="pill ${u.status==="blocked"?"bad":"ok"}">${u.status||"active"}</span></td><td>${esc(u.date||"—")}</td><td style="text-align:right"><button class="pill ${u.status==="blocked"?"info":"bad"}" style="border:0" onclick="toggleUserStatus('${u.id}')">${u.status==="blocked"?"Unblock":"Block"}</button></td></tr>`).join("")||"<tr><td colspan=9 class='muted'>No users match this search.</td></tr>"; })()}
    </table>
    ${(function(){ const q=(adminUsers._q||"").toLowerCase(); const list=users.filter(u=>q?(u.fullName||"").toLowerCase().includes(q)||(u.username||"").toLowerCase().includes(q)||(u.phone||"").toLowerCase().includes(q):true); const per=40, pg=Math.max(1,adminUsers._pg||1); const pages=Math.max(1,Math.ceil(list.length/per)); if(pages<=1) return ""; return `<div class="pagination"><button ${pg<=1?"disabled":""} onclick="adminUsers._pg=${pg-1};render()">‹</button><span class="muted" style="font-size:12px">Page ${pg}/${pages}</span><button ${pg>=pages?"disabled":""} onclick="adminUsers._pg=${pg+1};render()">›</button></div>`; })()}
    </div>`,"users");
}
function adminRoute(active){
  if(!session) return adminLoginForm();
  if(active==="team"){ return (role()&&role().team) ? adminTeam() : adminLayout(`<h1 style="margin-top:0">🔒 No access</h1><p class="muted">Role "${esc(role().label)}" team manage nahi kar sakta.</p>`,"team"); }
  { const g=(ANAV.find(a=>a[0]===active)||[])[3]; if(g && !canGroup(g)) return adminLayout(`<h1 style="margin-top:0">🔒 No access</h1><p class="muted">Aapka role "${esc(role().label)}" is page ki ijazat nahi deta.</p>`,active); }
  switch(active){
    case "dashboard":return adminDashboard();
    case "users":return adminUsers();
    case "products":return adminProducts();
    case "categories":return adminCategories();
    case "dropshipping":return adminDropshipping();
    case "pricing":return adminPricing();
    case "orders":return adminOrders();
    case "delivery":return adminDelivery();
    case "complaints":return adminComplaints();
    case "reviews":return adminReviews();
    case "wallet":return adminWallet();
    case "returns":return adminReturns();
    case "analytics":return adminAnalytics();
    case "coupons":return adminCoupons();
    case "integy":return adminIntegrations();
    case "settings":return adminSettings();
    case "team":return adminTeam();
    default:return adminDashboard();
  }
}

/* ---------- ANALYTICS (views, best-sellers, abandoned carts, conversions) ---------- */
function adminAnalytics(){
  const views=analytics.views||0, addCarts=analytics.addCarts||0;
  const ordersN=analytics.orders||0;
  const conv = addCarts? Math.round(ordersN/addCarts*100) : 0;
  // Best sellers from analytics.addToCart + order items
  const counts={};
  Object.entries(analytics.addToCart||{}).forEach(([id,n])=>{counts[id]=(counts[id]||0)+n;});
  orders.forEach(o=>o.items.forEach(it=>{counts[it.id]=(counts[it.id]||0)+it.qty;}));
  const best=Object.entries(counts).map(([id,n])=>({p:prod(id),n})).filter(x=>x.p).sort((a,b)=>b.n-a.n).slice(0,15);
  const pv=Object.entries(analytics.productViews||{}).map(([id,n])=>({p:prod(id),n})).filter(x=>x.p).sort((a,b)=>b.n-a.n).slice(0,15);
  // Abandoned carts = items added to cart but never ordered
  const orderedIds=new Set(); orders.forEach(o=>o.items.forEach(it=>orderedIds.add(it.id)));
  const abandonedProd=Object.entries(analytics.addToCart||{}).map(([id,n])=>({p:prod(id),n})).filter(x=>x.p&&!orderedIds.has(x.p.id)).sort((a,b)=>b.n-a.n).slice(0,15);
  const abandPct = addCarts? Math.round(abandonedProd.reduce((a,x)=>a+x.n,0)/addCarts*100):0;
  return adminLayout(`
    <h1 style="margin-top:0">📈 Analytics</h1>
    <div class="stats">
      <div class="stat"><div class="l">Page Views</div><div class="v">${views.toLocaleString()}</div></div>
      <div class="stat"><div class="l">Add to Carts</div><div class="v">${addCarts.toLocaleString()}</div></div>
      <div class="stat"><div class="l">Orders Placed</div><div class="v">${ordersN.toLocaleString()}</div></div>
      <div class="stat"><div class="l">Conversion Rate</div><div class="v">${conv}%</div></div>
      <div class="stat"><div class="l">Abandoned Cart %</div><div class="v">${abandPct}%</div></div>
      <div class="stat"><div class="l">Total Revenue</div><div class="t">${fmt2(orders.filter(o=>o.paymentStatus==="verified").reduce((a,o)=>a+o.total,0))}</div></div>
    </div>
    <div class="two" style="margin-top:20px;grid-template-columns:1fr 1fr">
      <div class="panel"><h3>🏆 Best Sellers</h3>${best.length?`<table><tr><th>Product</th><th>Sold</th></tr>${best.map(x=>`<tr><td class="line-clamp2" style="max-width:230px">${x.p.emoji} <b>${esc(x.p.name)}</b></td><td><b>${x.n}</b></td></tr>`).join("")}</table>`:"<p class='muted'>No sales data yet.</p>"}</div>
      <div class="panel"><h3>👀 Most Viewed</h3>${pv.length?`<table><tr><th>Product</th><th>Views</th></tr>${pv.map(x=>`<tr><td class="line-clamp2" style="max-width:230px">${x.p.emoji} <b>${esc(x.p.name)}</b></td><td><b>${x.n}</b></td></tr>`).join("")}</table>`:"<p class='muted'>No product views yet.</p>"}</div>
    </div>
    <div class="panel" style="margin-top:16px"><h3>🛒 Abandoned Carts (added to cart, not ordered)</h3>
      ${abandonedProd.length?`<table><tr><th>Product</th><th>Times Added</th></tr>${abandonedProd.map(x=>`<tr><td class="line-clamp2" style="max-width:320px">${x.p.emoji} <b>${esc(x.p.name)}</b></td><td><b>${x.n}</b></td></tr>`).join("")}</table>`:"<p class='muted'>No abandoned carts yet.</p>"}
      <p class="muted" style="font-size:12px;margin-top:8px">💡 Tip: send these customers a discount coupon (Coupons) to recover their carts.</p>
    </div>
    <div class="panel" style="margin-top:16px"><h3>📊 Category-wise Sales Report</h3>
      ${(function(){ const cs={}; orders.forEach(o=>(o.items||[]).forEach(it=>{ const pp=prod(it.id); const cat=pp?pp.catLabel:"Other"; const amt=(pp?pp.price:(it.price||0))*it.qty; const e=cs[cat]=cs[cat]||{n:0,rev:0,orders:new Set()}; e.n+=it.qty; e.rev+=amt; e.orders.add(o.id); }));
        const list=Object.entries(cs).sort((a,b)=>b[1].rev-a[1].rev);
        const totRev=list.reduce((a,x)=>a+x[1].rev,0);
        return list.length?`<table><tr><th>Category</th><th>Items Sold</th><th>Orders</th><th>Revenue</th><th>Share</th></tr>${list.slice(0,14).map(([cat,e])=>`<tr><td><b>${esc(cat)}</b></td><td>${e.n}</td><td>${e.orders.size}</td><td><b>${fmt2(e.rev)}</b></td><td>${totRev?Math.round(100*e.rev/totRev):0}%</td></tr>`).join("")}<tr><td><b>TOTAL</b></td><td>${list.reduce((a,x)=>a+x[1].n,0)}</td><td>${orders.length}</td><td><b>${fmt2(totRev)}</b></td><td>100%</td></tr></table>`:"<p class='muted'>Abhi koi sale nahi — orders aane par category-wise report yahan banegi.</p>"; })()}
    </div>`,"analytics");
}

/* ---------- COUPONS / MARKETING ---------- */
function adminCoupons(){
  return adminLayout(`
    <h1 style="margin-top:0">🎟️ Coupons &amp; Marketing</h1>
    <div class="notice info"><b>Event / Sale ke waqt yahan naya coupon banao.</b> E.g. Eid par <b>20% off</b>, New Year par <b>Rs. 300 off</b>. Customer checkout par code likhta hai → discount auto lag jaata hai.</div>
    <div class="panel" style="margin-top:14px">
      <h3>➕ Naya Coupon Banao (event/sale din)</h3>
      <div class="toolbar">
        <input class="input" id="nc_code" placeholder="CODE (e.g. EID25)" style="max-width:160px">
        <select class="select" id="nc_type" style="max-width:150px"><option value="pct">% off</option><option value="flat">Rs. off</option><option value="ship">Free delivery</option></select>
        <input class="input" id="nc_val" type="number" placeholder="Value" style="max-width:110px">
        <input class="input" id="nc_min" type="number" placeholder="Min order (Rs.)" style="max-width:140px">
        <input class="input" id="nc_note" placeholder="Event name (e.g. Eid Sale)" style="max-width:180px">
        <button class="btn btn-emerald" onclick="addCoupon()">➕ Create</button>
      </div>
    </div>
    <div class="panel" style="margin-top:14px;overflow:auto"><table>
      <tr><th>Code</th><th>Type</th><th>Discount</th><th>Min Order</th><th>Uses</th><th>Expiry</th><th>Active</th><th>Event / Note</th><th style="text-align:right">Actions</th></tr>
      ${coupons.map((c,i)=>`<tr>
        <td><b>${esc(c.code)}</b></td>
        <td>${c.type==="pct"?"% off":c.type==="flat"?"Rs. off":"Free delivery"}</td>
        <td>${c.type==="pct"?c.value+"%":c.type==="flat"?fmt(c.value):"—"}</td>
        <td>${c.minOrder?fmt(c.minOrder):"—"}</td>
        <td>${c.uses||0}${c.maxUses?(" / "+c.maxUses):""}</td>
        <td>${c.expiry||"—"}</td>
        <td><span class="pill ${c.active?"ok":"bad"}">${c.active?"Active":"Off"}</span></td>
        <td class="muted" style="font-size:12px">${esc(c.note||"—")}</td>
        <td style="text-align:right;white-space:nowrap">
          <button class="pill info" style="border:0" onclick="openEditCoupon(${i})">✏️ Edit</button>
          <button class="pill bad" style="border:0" onclick="delCoupon(${i})">🗑️ Delete</button>
        </td>
      </tr>`).join("")}
    </table></div>
    <p class="muted" style="font-size:12px;margin-top:8px">💡 Har coupon par <b>Edit</b> (change karo) aur <b>Delete</b> (hatao) ka button hai. Usage count se pata chalta hai kaunsa promo chal raha hai.</p>`,"coupons");
}
function addCoupon(){
  const code=$id("nc_code").value.trim().toUpperCase(); const type=$id("nc_type").value;
  const value=Number($id("nc_val").value)||0; const minOrder=Number($id("nc_min").value)||0;
  const note=$id("nc_note").value.trim();
  if(!code){toast("Enter a coupon code");return;}
  if(coupons.some(c=>c.code.toUpperCase()===code)){toast("Coupon already exists");return;}
  coupons.unshift({code,type,value,minOrder,active:true,uses:0,maxUses:0,expiry:"",note});
  markStorefrontDirty(); saveAll(); render(); toast("Coupon created 🎟️");
}
function openEditCoupon(i){
  const c=coupons[i]; if(!c)return;
  openModal(`<h3>✏️ Edit Coupon</h3>
    <input type="hidden" id="ce_i" value="${i}">
    <div class="field"><label class="label">Coupon Code</label><input class="input" id="ce_code" value="${esc(c.code)}"></div>
    <div class="grid2">
      <div class="field"><label class="label">Type</label><select class="select" id="ce_type"><option value="pct" ${c.type==="pct"?"selected":""}>% off</option><option value="flat" ${c.type==="flat"?"selected":""}>Rs. off</option><option value="ship" ${c.type==="ship"?"selected":""}>Free delivery</option></select></div>
      <div class="field"><label class="label">Value (${c.type==="pct"?"%":c.type==="flat"?"Rs.":"—"})</label><input class="input" type="number" id="ce_val" value="${c.value}"></div>
    </div>
    <div class="grid2">
      <div class="field"><label class="label">Min Order (Rs.)</label><input class="input" type="number" id="ce_min" value="${c.minOrder}"></div>
      <div class="field"><label class="label">Max Uses (0 = unlimited)</label><input class="input" type="number" id="ce_max" value="${c.maxUses}"></div>
    </div>
    <div class="grid2">
      <div class="field"><label class="label">Start Date (optional)</label><input class="input" type="date" id="ce_start" value="${c.start||""}"></div>
      <div class="field"><label class="label">Expiry (optional)</label><input class="input" type="date" id="ce_exp" value="${c.expiry}"></div>
      <div class="field"><label class="label">Active</label><select class="select" id="ce_active"><option value="1" ${c.active?"selected":""}>Yes</option><option value="0" ${c.active?"":"selected"}>No</option></select></div>
    </div>
    <div class="field"><label class="label">Event / Note</label><input class="input" id="ce_note" value="${esc(c.note)}"></div>
    <div class="form-row"><button class="btn btn-emerald" onclick="saveEditCoupon()">💾 Save</button><button class="btn btn-outline" onclick="closeModal()">Cancel</button></div>
  `);
}
function saveEditCoupon(){
  const i=Number($id("ce_i").value); const c=coupons[i]; if(!c)return;
  c.code=$id("ce_code").value.trim().toUpperCase();
  c.type=$id("ce_type").value;
  c.value=Number($id("ce_val").value)||0;
  c.minOrder=Number($id("ce_min").value)||0;
  c.maxUses=Number($id("ce_max").value)||0;
  c.expiry=$id("ce_exp").value;
  c.start=$id("ce_start").value;
  c.active=$id("ce_active").value==="1";
  c.note=$id("ce_note").value.trim();
  markStorefrontDirty(); saveAll(); closeModal(); render(); toast("Coupon updated ✅");
}
function delCoupon(i){ const _dc=coupons[i]; if(_dc&&_dc.code){ const _cd=String(_dc.code).trim().toUpperCase(); if(!couponGraves.includes(_cd)){ couponGraves.push(_cd); couponGraves=couponGraves.slice(-500); store.set("nukto.couponGraves",couponGraves); } } coupons.splice(i,1); markStorefrontDirty(); saveAll(); render(); toast("Coupon deleted"); }

/* ---------- INTEGRATIONS (Supabase + Brevo) ---------- */
function adminIntegrations(){
  return adminLayout(`
    <h1 style="margin-top:0">🔌 Integrations</h1>
    <div class="notice info"><b>Why these?</b> Supabase = free cloud database &amp; image storage. Brevo = automatic order/transaction emails. Both are optional — the store works fully offline without them.</div>
    <div class="two" style="margin-top:14px">
      <div class="panel"><h3>🗄️ Supabase (Cloud Database)</h3>
        <div class="field"><label class="label">Project URL</label><input class="input" id="sb_url" value="${esc(supabase.url)}" placeholder="https://xxxx.supabase.co"></div>
        <div class="field"><label class="label">Anon Public Key</label><input class="input" id="sb_key" value="${esc(supabase.key)}" placeholder="eyJhbGciOi..."></div>
        <button class="btn btn-emerald" onclick="saveIntegrations()">💾 Save Supabase</button>
      </div>
      <div class="panel"><h3>✉️ Brevo (Email Marketing)</h3>
        <div class="field"><label class="label">Brevo API Key</label><input class="input" id="br_key" value="${esc(brevo.apiKey)}" placeholder="xkeysib-..."></div>
        <div class="field"><label class="label">Sender Name</label><input class="input" id="br_name" value="${esc(brevo.senderName)}"></div>
        <div class="field"><label class="label">Sender Email</label><input class="input" id="br_email" value="${esc(brevo.senderEmail)}" placeholder="orders@maneshkumarcommissionagent.dpdns.org"></div>
        <button class="btn btn-emerald" onclick="saveIntegrations()">💾 Save Brevo</button>
      </div>
    </div>
    <div class="panel" style="margin-top:16px"><h3>🌍 Global Storefront Sync</h3>
      <p class="muted">Admin changes (price/stock/name/discount/variants, deletes, categories, coupons, banner/settings) yahan se <b>Publish</b> karo — phir <b>sab customers aur devices</b> par live. Bina publish ke changes sirf is browser me rehte hain.</p>
      <div class="notice ${isStorefrontDirty()?"warn":"info"}" style="margin:10px 0">${isStorefrontDirty()?"🟡 <b>Unpublished changes</b> — Publish dabao taake sab par live hon.":"🟢 Sab kuch published (koi pending change nahi)."}</div>
      <div class="muted" style="font-size:12px;margin-bottom:10px">Last published: ${esc(store.get("nukto.storefrontPublishedAt","kabhi nahi"))} · Last pulled: ${esc(store.get("nukto.storefrontPulledAt","—"))}</div>
      <div class="field"><label class="label">Admin Sync Token (sirf is browser me save hota hai — kabhi share/cloud me nahi jata)</label><input class="input" type="password" id="sy_tok" value="${esc(adminSyncToken())}" placeholder="paste ADMIN_SYNC_TOKEN, phir Save"></div>
      <div class="form-row">
        <button class="btn btn-outline" onclick="saveSyncToken()">🔑 Save Token</button>
        <button class="btn btn-emerald" onclick="publishStorefront()">🌍 Publish to All Devices</button>
        <button class="btn btn-outline" onclick="pullStorefront(true)">⬇️ Pull Latest</button>
      </div>
      <div class="form-row" style="margin-top:10px">
        <button class="btn btn-outline" onclick="seedCatalogToCloud()">🧱 Seed Full Catalog (pehli baar + weekly CSV ke baad, phir Publish)</button>
      </div>
      <p class="muted" style="font-size:12px">Seed = poori catalog server par (secure checkout ke liye), overrides mehfooz rehte hain. Customer data, wallets, orders, passwords, team aur keys <b>kabhi sync nahi hote</b>.</p>
    </div>
    <div class="panel" style="margin-top:16px"><h3>💾 Backups</h3>
      <p class="muted">Export your full store data to a file, or restore from a backup. Keep copies of your JSON backup on Google Drive / email.</p>
      <div class="form-row">
        <button class="btn btn-emerald" onclick="backupData()">⬇️ Download Backup</button>
        <label class="btn btn-outline">⬆️ Restore Backup<input type="file" accept=".json" style="display:none" onchange="restoreData(this)"></label>
        <button class="btn btn-outline" onclick="resetDemoData()">↺ Reset Demo Data</button>
      </div>
    </div>
    <div class="notice warn" style="margin-top:16px"><b>🔐 Security:</b> Never share your keys publicly. The Supabase <b>anon key</b> is safe for frontend use, but keep your Brevo API key private — it can send emails on your behalf.</div>`,"integy");
}
function saveIntegrations(){
  supabase.url=$id("sb_url").value.trim(); supabase.key=$id("sb_key").value.trim();
  store.set("nukto.supabase",supabase);
  // Brevo is session-only: update in memory, DO NOT persist to localStorage or the store.
  brevo.apiKey=$id("br_key").value.trim() || ""; brevo.senderName=$id("br_name").value.trim(); brevo.senderEmail=$id("br_email").value.trim();
  saveAll(); toast("Integrations saved ✅ (Brevo API key is session-only — not stored)");
}
function backupData(){
  const data={settings,supabase,coupons,analytics,prodEdit,users,orders,txns,returns,team,catRatios,prodRatios,priceGuard};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="mkca-backup-"+new Date().toISOString().slice(0,10)+".json"; a.click(); URL.revokeObjectURL(a.href);
  toast("Backup downloaded ⬇️");
}
function restoreData(input){
  const f=input.files[0]; if(!f)return;
  const rd=new FileReader(); rd.onload=()=>{ try{
    const d=JSON.parse(rd.result);
    if(d.settings) settings=Object.assign({},DEFAULT_SETTINGS,d.settings);
    if(d.supabase) supabase=d.supabase; if(d.brevo) brevo=d.brevo;
    if(d.coupons) coupons=d.coupons; if(d.analytics) analytics=d.analytics;
    if(d.prodEdit) prodEdit=d.prodEdit; if(d.productDiscounts) productDiscounts=d.productDiscounts; if(d.orders) orders=d.orders; if(d.team) team=d.team; if(d.catRatios) catRatios=d.catRatios; if(d.prodRatios) prodRatios=d.prodRatios; if(d.priceGuard!=null) priceGuard=d.priceGuard;
    if(d.txns) txns=d.txns; if(d.returns) returns=d.returns; if(d.users) users=d.users;
    PRODUCTS=RAW.map(norm); consolidateCatalogProducts(); applyOverrides(); shuffleProducts(); CATEGORIES=buildCategories(); buildPromoDiscounts(); sanitizeCart();
    saveAll(); render(); toast("Backup restored ✅");
  }catch(e){ toast("Invalid backup file ❌"); } };
  rd.readAsText(f);
}
function resetDemoData(){ if(!confirm("Reset all demo data? This clears orders/users/settings."))return; localStorage.clear(); location.reload(); }

/* ---------- support / terms / about ---------- */
function support(){
  const faqs=[["How do I place an order?","Browse, add to cart, checkout, fill delivery info, choose payment, place order."],["What payment methods are accepted?","MK Wallet, EasyPaisa, JazzCash."],["What is MK Wallet?","In-built wallet, 1 coin = 1 PKR. Deposit and shop instantly."],["How does delivery work?","We deliver nationwide. The delivery charge is shown at checkout, and easy returns are accepted within 48 hours."],["Can I return an item?","Yes — easy returns within 48 hours of delivery."],["How do I top up my wallet?","Wallet → Top Up, send payment, submit transaction ID. Team verifies and adds the balance."],["How can I contact support?","WhatsApp "+settings.phone+" or email "+settings.supportEmail+"."]];
  return `<div class="wrap"><div class="hero" style="padding:36px 40px"><h1>Need Help? We're Here! 😊</h1><p class="urdu" style="color:rgba(255,255,255,.88);margin:6px 0 14px">مدد چاہیے؟ ہم یہاں ہیں!</p><a href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}" target="_blank" rel="noopener" class="btn btn-gold">💬 Chat on WhatsApp</a></div>
    <div class="sec"><div class="sec-head"><h2>Frequently Asked Questions</h2></div>${faqs.map(([q,a])=>`<details class="faq"><summary>${q}<span style="color:var(--muted)">▾</span></summary><div class="body">${a}</div></details>`).join("")}</div>
    <div class="sec"><div class="sec-head"><h2>Contact Us</h2></div>
      <div class="two"><div class="panel"><div class="row"><div style="font-size:26px">💬</div><div><b>WhatsApp</b><div class="muted">${settings.phone}</div></div></div>
      <div class="row"><div style="font-size:26px">✉️</div><div><b>Email</b><div class="muted">${settings.supportEmail}</div></div></div>
      <div class="row"><div style="font-size:26px">⏰</div><div><b>Business Hours</b><div class="muted">9 AM – 11 PM PKT · response within 2 hours</div></div></div></div>
      <div class="panel"><h3>Send us a message</h3><div class="field"><label class="label">Name</label><input class="input"></div><div class="field"><label class="label">Email</label><input class="input" type="email"></div><div class="field"><label class="label">Subject</label><input class="input"></div><div class="field"><label class="label">Message</label><textarea class="textarea"></textarea></div><button class="btn btn-emerald" style="width:100%;justify-content:center" onclick="toast('Message sent ✅')">Send Message</button></div></div>
    </div></div>`;
}
// Public information pages: no login required; reuse the existing storefront styles.
function shopInfoLinks(){ return [["contact","Contact Us"],["terms","Terms &amp; Conditions"],["privacy","Privacy &amp; Cookies"],["shipping","Shipping &amp; Delivery"],["refund-policy","Returns, Refunds &amp; Cancellation"],["about","About Us"]]; }
function shopInfoNav(){ return `<nav aria-label="Shop information" style="display:flex;flex-wrap:wrap;gap:10px">${shopInfoLinks().map(([route,label])=>`<a class="btn btn-outline" href="#${route}">${label}</a>`).join("")}</nav>`; }
function shopInfoPage(title,body){
  return `<div class="wrap" style="max-width:820px"><a class="link" href="#settings">← Settings</a><h1>${title}</h1><p class="muted">Manesh Kumar Commission Agent · Last updated: 13 September 2026</p>${body}<div class="panel" style="margin:16px 0">${shopInfoNav()}</div></div>`;
}
function policySection(title,body){ return `<section class="panel" style="margin:16px 0"><h2>${title}</h2><div style="color:var(--ink2);line-height:1.8">${body}</div></section>`; }
function contact(){
  // Merchant/payment verification ke liye ye details EXACT isi spelling me dikhna zaroori hain.
  // Address aur phone sab se numayan (largest) rakhe hain kyunki reviewer inhi ko check karta hai.
  const row=(label,value,big)=>`<div style="margin:0 0 14px"><div style="font-size:13px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:var(--muted)">${label}</div><div style="font-size:${big?"22px":"17px"};font-weight:${big?"800":"600"};line-height:1.45;color:var(--ink)">${value}</div></div>`;
  const addr="Mohallah Shaikh, Berani, Jam Nawaz Ali, Sanghar, Sindh, Pakistan";
  // Keep this value explicit so the correspondence field can never fall back to a vague label.
  const correspondenceAddr="Mohallah Shaikh, Berani, Jam Nawaz Ali, Sanghar, Sindh, Pakistan";
  const email=esc(settings.supportEmail);
  return shopInfoPage("Contact Us",policySection("Business contact details",`
    <p>For order enquiries, delivery issues, returns, complaints or privacy requests, contact us using the official business details below.</p>
    <div class="panel" style="border:2px solid var(--primary);margin:12px 0;padding:20px 22px">
      ${row("Business Name:",esc(settings.storeName),false)}
      ${row("Business Address:",addr,true)}
      ${row("Correspondence Address:",correspondenceAddr,true)}
      ${row("Phone / WhatsApp:",`<a class="link" href="tel:+${waNumber(settings.phone)}" style="font-size:26px;font-weight:800">${esc(settings.phone)}</a> <a class="btn btn-emerald" href="https://wa.me/${waNumber(settings.whatsapp||settings.phone)}" target="_blank" rel="noopener noreferrer" style="margin-left:10px;vertical-align:middle">💬 WhatsApp</a>`,true)}
      ${row("Email:",`<a class="link" href="mailto:${email}">${email}</a>`,false)}
    </div>
    <p class="muted">Please contact support for return instructions before sending any parcel.</p>
  `)+policySection("Orders &amp; complaints",`<p>Include your order ID, contact number and a description of the issue. For damaged or incorrect items, include photos where possible. Never send passwords, OTPs or payment PINs.</p><p><a class="link" href="#orders">View your orders</a> &middot; <a class="link" href="#support">Help &amp; Support</a></p>`));
}
function terms(){
  return shopInfoPage("Terms &amp; Conditions",
    policySection("1. Shopping with Manesh Kumar Commission Agent",`<p>These terms apply to purchases and use of Manesh Kumar Commission Agent, a Pakistan-based online shop. By placing an order, you agree to these terms and the linked shipping, returns and privacy policies. Nothing here removes any rights or remedies you have under applicable consumer law.</p>`)+
    policySection("2. Accounts &amp; acceptable use",`<p>Provide accurate contact and delivery details and keep your account credentials confidential. Do not place fraudulent orders, misuse payment services or attempt unauthorised access. Contact support if you suspect account misuse.</p>`)+
    policySection("3. Products, prices &amp; payment",`<p>Prices are in Pakistani Rupees (PKR). Review product options, availability, delivery charges, discounts and any other charges in the checkout total before ordering. Prices may change for future purchases. Payment methods currently include MK Wallet, EasyPaisa and JazzCash; advance payment is required before dispatch. Payment verification and stock availability affect fulfilment.</p><p>If a product or price error prevents fulfilment, we will contact you about the available options rather than substitute an item without agreement.</p>`)+
    policySection("4. MK Wallet",`<p>One MK Coin equals one PKR for purchases on this shop. Deposits require verification. Wallet withdrawal or deposit-refund requests are reviewed by support, subject to applicable law. See the <a class="link" href="#refund-policy">refund policy</a> for order refunds.</p>`)+
    policySection("5. Delivery, returns &amp; cancellation",`<p>See our <a class="link" href="#shipping">Shipping &amp; Delivery Policy</a> and <a class="link" href="#refund-policy">Returns, Refunds &amp; Cancellation Policy</a>. Our standard return request window is 48 hours after delivery; this does not restrict statutory remedies for faulty, incorrect or misdescribed goods.</p>`)+
    policySection("6. Privacy",`<p>Our <a class="link" href="#privacy">Privacy &amp; Cookies Policy</a> explains how shopping, account and order information is handled.</p>`)+
    policySection("7. Applicable law, disputes &amp; updates",`<p>Applicable laws of Pakistan govern these terms. Please <a class="link" href="#contact">contact us</a> first about a complaint so we can try to resolve it. This does not prevent you from seeking help from a competent consumer authority or court. No exclusion of liability applies where prohibited by law. Updates will be published with a revised date; changes do not retrospectively remove rights relating to an existing order.</p>`));
}
function privacyPolicy(){
  return shopInfoPage("Privacy &amp; Cookies Policy",
    policySection("Information we handle",`<p>Manesh Kumar Commission Agent handles information you provide for accounts, checkout and support, such as your name, email, phone number, delivery address, order history, wallet transactions, payment references and any submitted payment proof. The storefront also records page/product views and cart activity.</p>`)+
    policySection("Why information is used &amp; shared",`<p>Information is used to manage accounts, verify payments, fulfil and deliver orders, handle returns and complaints, protect against misuse and maintain the shop. Relevant information may be processed by hosting/database providers, payment services and couriers where needed for these purposes, or disclosed when legally required. We do not sell your personal information. Service providers may process information outside Pakistan.</p>`)+
    policySection("Browser storage &amp; cookies",`<p>The site uses browser storage for shopping and account state, cart, wishlist, preferences and the cookie-banner choice. The banner saves your analytics preference; the current storefront also records basic page and cart counters. Declining the banner does not disable all local activity counters. You can clear site data in your browser settings, which may also reset your cart, preferences and sign-in state.</p><button class="btn btn-outline" type="button" onclick="consent=null;store.del('nukto.consent');showConsent()">Review cookie preference</button>`)+
    policySection("Retention, security &amp; your requests",`<p>Order, payment and support records may need to be retained for fulfilment, accounting, disputes and legal obligations. No online storage or transmission is completely secure. To request access, correction or deletion of your information, or ask about retention, email <a class="link" href="mailto:support@maneshkumarcommissionagent.dpdns.org">support@maneshkumarcommissionagent.dpdns.org</a>. We may need to verify your identity and may retain information required by law or for unresolved transactions.</p>`));
}
function shippingPolicy(){
  return shopInfoPage("Shipping &amp; Delivery Policy",
    policySection("Coverage &amp; delivery charges",`<p>We arrange delivery across Pakistan, subject to courier service availability at your address. ${esc(settings.deliveryNote)}</p><p>The configured standard delivery fee is <b>${fmt(settings.deliveryFee)}</b>. The applicable delivery charge and any eligible free-delivery offer are shown at checkout before you place your order.</p>`)+
    policySection("Processing &amp; tracking",`<p>Orders are processed after payment verification and stock confirmation. Delivery time depends on your location, stock and courier service; a specific arrival date is not guaranteed unless explicitly confirmed. You can check available updates on the <a class="link" href="#tracking">Track Order</a> page or contact support with your order ID.</p>`)+
    policySection("Address changes, delays &amp; delivery issues",`<p>Provide a complete delivery address and reachable phone number. Contact us promptly for corrections before dispatch. If a parcel is delayed, missing, damaged or marked delivered but not received, <a class="link" href="#contact">contact support</a> so we can investigate with the courier. Any redelivery arrangements and related charges should be confirmed with support before proceeding.</p>`));
}
function refundPolicy(){
  return shopInfoPage("Returns, Refunds &amp; Cancellation",
    policySection("Requesting a return",`<p>Our standard return request window is <b>48 hours from delivery</b>. For standard returns, keep products unused and in their original packaging with included accessories. If an item is faulty, damaged, incorrect or not as described, explain the issue and provide photos where possible; opening a package to discover a fault does not itself remove your statutory rights.</p><p>Use <a class="link" href="#orders">My Orders</a> or <a class="link" href="#contact">contact support</a> with your order ID and reason. Obtain return instructions and the correct return address before sending a parcel. Support will confirm return shipping arrangements and any applicable costs before you proceed.</p>`)+
    policySection("Refunds",`<p>Returns are reviewed and any required inspection is completed before approval. The shop's current standard process credits approved refunds to your MK Wallet, normally within 2–3 business days after approval. If a wallet credit is unsuitable, contact support to discuss the available refund method, including any refund required by applicable law. Support will confirm the approved amount, treatment of delivery charges and payment-processing timing for your case.</p>`)+
    policySection("Cancellation",`<p>Contact support as soon as possible with your order ID to request cancellation before dispatch. Cancellation is subject to the order's fulfilment status and is not confirmed until support responds. If already dispatched, the return process may apply. For prepaid orders cancelled or unable to be fulfilled, contact support to arrange the applicable refund.</p>`)+
    policySection("Your consumer rights",`<p>The standard 48-hour policy does not exclude rights or remedies provided by applicable law, including for defective, incorrect or misdescribed goods. If you disagree with a return or refund decision, contact <a class="link" href="mailto:support@maneshkumarcommissionagent.dpdns.org">support@maneshkumarcommissionagent.dpdns.org</a> with your order details for review.</p>`));
}
function about(){
  return `<div class="wrap" style="max-width:900px">
    <section class="hero" style="margin-bottom:20px">
      <span class="hero-eyebrow"><i class="pip"></i>About us</span>
      <h1>${esc(settings.storeName)}</h1>
      <p class="urdu">سوچو، دیکھو، خریدو</p>
      <p class="banner-line">Ek commission agent jo aap aur asal supplier ke darmiyan khara hai — sahi maal, sahi daam.</p>
    </section>
    <div class="panel" style="margin:0 0 16px">
      <p style="color:var(--ink2);font-size:17px;line-height:1.8;margin:0">
        <b>${esc(settings.storeName)}</b> Sindh, Pakistan se chalne wali ek commission agency aur online store hai.
        Hum suppliers se seedha maal uthate hain aur aap tak poore Pakistan mein pohanchate hain —
        <b>${allProducts().length.toLocaleString()} products</b> ${CATEGORIES.length} categories mein,
        trusted courier ke zariye. Payment ${esc(WALLET_NAME)}, EasyPaisa ya JazzCash se,
        aur 48 ghanton ke andar easy returns.
      </p>
    </div>
    <div class="sec"><div class="sec-head"><h2>Hum par bharosa kyun?</h2></div>
      <div class="trust">
        <div class="tb"><div class="i">🤝</div><b>Commission Agent</b><span class="muted" style="display:block;font-size:13px;margin-top:4px">Supplier se seedha rabta</span></div>
        <div class="tb"><div class="i">🇵🇰</div><b>Poore Pakistan mein</b><span class="muted" style="display:block;font-size:13px;margin-top:4px">Nationwide delivery</span></div>
        <div class="tb"><div class="i">💬</div><b>WhatsApp Support</b><span class="muted" style="display:block;font-size:13px;margin-top:4px">${esc(settings.phone)}</span></div>
        <div class="tb"><div class="i">↩️</div><b>48-hour Returns</b><span class="muted" style="display:block;font-size:13px;margin-top:4px">Aasan wapsi policy</span></div>
      </div>
    </div>
    <div class="notice info" style="margin-top:18px"><b>Contact:</b> WhatsApp ${esc(settings.phone)} · <a class="link" href="mailto:${esc(settings.supportEmail)}">${esc(settings.supportEmail)}</a> · <a class="link" href="#contact">Full business details</a></div>
    <div class="panel" style="margin:16px 0">${shopInfoNav()}</div>
  </div>`;
}

/* ---------- router ---------- */
let debT;
function debRender(){ clearTimeout(debT); debT=setTimeout(render,200); }
let _anaT=null;
function _saveAnalytics(){ clearTimeout(_anaT); _anaT=setTimeout(()=>store.set("nukto.analytics",analytics),400); }
function render(){
  const hash=location.hash.replace("#","");
  let [view,arg]=hash.split(":");
  analytics.views=(analytics.views||0)+1;
  if(view==="product"&&arg){ const _p=resolveProduct(arg); const _k=_p?_p.id:arg;
    analytics.productViews[_k]=(analytics.productViews[_k]||0)+1; }
  _saveAnalytics();
  let content;
  switch(view){
    case "home":content=productsPage("","","");break;   // no separate landing page — the shop IS the home page
    case "products":content=productsPage("",arg,"");break;
    case "search":content=productsPage(safeDecode(arg),"","");break;
    case "category":content=productsPage("",arg,"");break;
    case "tag":activeTag=arg;content=productsPage("",arg&&false,"");break;
    case "sections":content=sectionsPage();break;
    case "categories":content=categoriesPage();break;
    case "product":content=product(arg);break;   // arg = slug (ya legacy raw id)
    case "cart":content=cartView();break;
    case "checkout":content=checkout();break;
    case "confirmation":content=confirmation(arg);break;
    case "reset":content=resetView(arg);break;
    case "login":content=login();break;
    case "signup":content=signup();break;
    case "account":content=account();break;
    case "orders":content=ordersView();break;
    case "wishlist":content=wishlistView();break;
    case "tracking":content=trackingView(arg);break;
    case "complaint":content=complaint();break;
    case "returns":content=returnsView();break;
    case "wallet":content=wallet();break;
    case "settings":content=settings2();break;
    case "support":content=support();break;
    case "contact":content=contact();break;
    case "terms":content=terms();break;
    case "privacy":content=privacyPolicy();break;
    case "shipping":content=shippingPolicy();break;
    case "refund-policy":content=refundPolicy();break;
    case "about":content=about();break;
    case "admin":content=adminRoute(arg);break;
    default:content=productsPage("","","");view="home";
  }
  const isAdmin=view==="admin";
  // Admin = clean shell only: hide the public storefront header, footer, theme FAB/panel, cookie bar.
  const hdr=$id("header"); if(hdr) hdr.style.display=isAdmin?"none":"block";
  // footer shows on every public page (owner 2026-12-22); admin keeps a clean shell
  const _ftr=$id("footer"); if(_ftr){ if(isAdmin){ _ftr.innerHTML=""; _ftr.style.display="none"; } else { renderFooter(); } }
  const tf=$id("themeFab"); if(tf) tf.style.display="none"; // floating circle removed (confused with WhatsApp button) — themes in Settings
  const tp=$id("themePanel"); if(tp){ if(isAdmin) tp.classList.remove("open"); }
  const cb=$id("cookiebar"); if(cb) cb.style.display=isAdmin?"none":"";
  $id("app").innerHTML=content;
  renderHeader();
  try{ attachFeedObserver(); }catch(e){}   // endless feed: load more as shopper nears the end
  try{ smoothMedia(); }catch(e){}          // pause/play video thumbs only while visible
  try{ buildSnow(); }catch(e){}            // winter mode snowfall follows the active view
  try{ sweepOrderTimelines(); }catch(e){}  // COD/ETA: past-due orders flip to DELAYED
  $id("loading").style.display="none";
  if(!productsPage._appending) window.scrollTo(0,0);
  // SEO: dynamic titles/descriptions
  // canonical URL har view ke liye (product par slug wala saaf URL)
  (function(){
    const cn=document.querySelector('link[rel="canonical"]'); if(!cn) return;
    const _p = (view==="product"&&arg) ? resolveProduct(arg) : null;
    cn.setAttribute("href", _p ? "https://maneshkumarcommissionagent.dpdns.org/#product:"+productSlug(_p)
      : "https://maneshkumarcommissionagent.dpdns.org/"+(view&&view!=="home"&&view!=="products"?"#"+view:""));
  })();
  if(view==="product"&&arg){ const p=resolveProduct(arg); if(p){
      document.title=decodeHTML(p.name)+" — "+settings.storeName;
      const md=document.querySelector('meta[name="description"]');
      if(md) md.setAttribute("content",decodeHTML(p.desc||p.name).slice(0,150));
    } }
  else if(view==="category"&&arg){ document.title=getCat(arg).name+" — "+settings.storeName; }
  else if(view==="home"){ document.title=settings.storeName; }
  else if(view==="checkout"){ document.title="Checkout — "+settings.storeName; }
  else if(view==="cart"){ document.title="Cart — "+settings.storeName; }
  else if(view==="admin"){ document.title="Admin — "+settings.storeName; }
  else if(view==="support"){ document.title="Support — "+settings.storeName; }
  else { document.title=settings.storeName; }
}
window.addEventListener("hashchange",render);

/* ---------- boot ---------- */
let booted=false;
function boot(){
  if(booted) return;
  booted=true;
  /* Runtime security guard: unknown domain -> refuse to render; injected nodes
     -> removed + logged; clipboard -> command-shaped text refused. (2026-10-28) */
  try{ if(!hostGuard()) return; }catch(e){}
  try{ startInjectionWatch(); }catch(e){}
  try{ lockClipboard(); }catch(e){}
  try{ applyThemeOnce(); injectThemePanel(); }catch(e){}
  /* Owner: "Nukto.Shop/admin pr admin panel open hona chahye" — a /admin path opens the
     panel straight away (vercel.json rewrites /admin → index.html, this jumps to #admin). */
  try{
    const path=(location.pathname||"").replace(/\/+$/,"");
    if(/\/admin$/i.test(path) && !/^#admin/i.test(location.hash||"")) location.hash="#admin";
  }catch(e){}
  try{ initCatalog(); }catch(e){ console.error("initCatalog:", e); }
  try{ purgeStaleData(); }catch(e){ console.warn("purgeStaleData:", e); }
  try{ flattenDelivery199Once(); }catch(e){ console.warn("flattenDelivery199Once:", e); }
  try{ reconcileWallet(); }catch(e){}
  render();
  showConsent();
  loadCloud();          // reviews/analytics pull (best-effort)
  pullStorefront();     // global storefront snapshot pull (best-effort, dirty-safe)
}
// show the skeleton while catalog.js (10MB) downloads/parses, then render.
if(document.readyState === "complete" || document.readyState === "interactive") boot();
else document.addEventListener("DOMContentLoaded", boot);
// safety: never leave the loader visible if 'load' is somehow delayed
setTimeout(function(){ if(!booted) boot(); }, 3500);
