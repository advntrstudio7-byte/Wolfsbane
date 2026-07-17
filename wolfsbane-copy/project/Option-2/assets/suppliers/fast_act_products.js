const FAST_ACT_PRODUCTS = [
  { 
    id: 'Ambulance Kit', 
    name: 'Ambulance Kit', 
    images: ['assets/suppliers/fastact_gallery/Ambulance Kit/Ambulance kit.png', 'assets/suppliers/fastact_gallery/Ambulance Kit/Screen Shot 2022-10-05 at 11.32.30 AM.png', 'assets/suppliers/fastact_gallery/Ambulance Kit/Screen Shot 2022-10-05 at 11.36.50 AM.png'], 
    description: 'Comprehensive FAST-ACT ambulance kit designed for first responders. Quickly neutralizes toxic spills and airborne hazards in emergency vehicles.' 
  },
  { 
    id: 'Bulk Pail', 
    name: 'Bulk Pail', 
    images: ['assets/suppliers/fastact_gallery/Bulk Pail/Bringing out Fast-Act.jpeg', 'assets/suppliers/fastact_gallery/Bulk Pail/Bulk Pail.png', 'assets/suppliers/fastact_gallery/Bulk Pail/FD8.JPG', 'assets/suppliers/fastact_gallery/Bulk Pail/HM12.JPG'], 
    description: 'High-capacity FAST-ACT decontamination powder in a durable bulk pail. Ideal for large-scale hazard neutralization and industrial spills.' 
  },
  { 
    id: 'Civilian Humanitarian Kit (CHK)', 
    name: 'Civilian Humanitarian Kit (CHK)', 
    images: ['assets/suppliers/fastact_gallery/Civilian Humanitarian Kit (CHK)/CHK.png'], 
    description: 'A rapid deployment safety kit for civilian and humanitarian missions. Provides immediate protection against chemical threats.' 
  },
  { 
    id: 'Decon Mitt', 
    name: 'Decon Mitt', 
    images: ['assets/suppliers/fastact_gallery/Decon Mitt/Decon Mitt.png', 'assets/suppliers/fastact_gallery/Decon Mitt/Dieter - Decon Mitts.mp4', 'assets/suppliers/fastact_gallery/Decon Mitt/HM9.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/IMG_6670.HEIC', 'assets/suppliers/fastact_gallery/Decon Mitt/MicrosoftTeams-image (11).png', 'assets/suppliers/fastact_gallery/Decon Mitt/PD15.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/PD18.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/PD19.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/Product+page+layout+FA.1700062313322 (1).docx'], 
    description: 'A specialized, easy-to-use mitt pre-loaded with FAST-ACT powder. Safely wipe away and neutralize liquid and vapor hazards from surfaces.' 
  },
  { 
    id: 'Decon Powder', 
    name: 'Decon Powder', 
    images: ['assets/suppliers/fastact_gallery/Decon Powder/Decon Powder.png'], 
    description: 'Advanced chemical neutralization powder. Fast-acting formula designed for immediate deployment against unknown toxic spills.' 
  },
  { 
    id: 'Decon Wipes', 
    name: 'Decon Wipes', 
    images: ['assets/suppliers/fastact_gallery/Decon Wipes/Decon Wipes 1.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Decon Wipes 2.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Dieter - All Hazard Wipes.mp4', 'assets/suppliers/fastact_gallery/Decon Wipes/FAST-ACT 3-Packet Wipes.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Image-7-1.jpeg', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image (39).png', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image-32-scaled.jpg', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image-45-scaled.jpg'], 
    description: 'Convenient, individually packaged wipes treated with FAST-ACT. Perfect for rapid spot-decontamination of gear and skin-adjacent equipment.' 
  },
  { 
    id: 'Defend Kit', 
    name: 'Defend Kit', 
    images: ['assets/suppliers/fastact_gallery/Defend Kit/defend-kit-Product-Image-2.png'], 
    description: 'An all-in-one personal defense kit. Combines critical FAST-ACT components to ensure safety in hazardous environments.' 
  },
  { 
    id: 'FAST-ACT RDK', 
    name: 'FAST-ACT RDK', 
    images: ['assets/suppliers/fastact_gallery/FAST-ACT RDK/FA RDK .png'], 
    description: 'The ultimate Rapid Deployment Kit. Contains everything needed for immediate, on-the-go hazard containment and neutralization.' 
  },
  { 
    id: 'Individual Decontamination Kit', 
    name: 'Individual Decontamination Kit', 
    images: ['assets/suppliers/fastact_gallery/Individual Decontamination Kit/Individual Decontamination Kit.png', 'assets/suppliers/fastact_gallery/Individual Decontamination Kit/PD17.JPG'], 
    description: 'Compact, personal decontamination kit designed to be carried easily by operators for immediate self-decontamination.' 
  },
  { 
    id: 'Lithium hazard response station', 
    name: 'Lithium hazard response station', 
    images: ['assets/suppliers/fastact_gallery/Lithium hazard response station/EV kit.png', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-kit-image-1_Page_1-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-kit-image-1_Page_2-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-Kit-images-part-2_Page_2-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-Kit-images-part-2_Page_3-scaled.jpg'], 
    description: 'A specialized response station tailored for lithium battery fires and hazards, leveraging FAST-ACT technology.' 
  },
  { 
    id: 'Microfiber Towel Pack', 
    name: 'Microfiber Towel Pack', 
    images: ['assets/suppliers/fastact_gallery/Microfiber Towel Pack/Microfiber Towel Pack.png', 'assets/suppliers/fastact_gallery/Microfiber Towel Pack/toweluse.png'], 
    description: 'Highly absorbent microfiber towels designed for efficient hazard cleanup when used alongside FAST-ACT powder.' 
  },
  { 
    id: 'ODK', 
    name: 'ODK', 
    images: ['assets/suppliers/fastact_gallery/ODK/FD14.JPG', 'assets/suppliers/fastact_gallery/ODK/FD32.JPG', 'assets/suppliers/fastact_gallery/ODK/FD33.JPG', 'assets/suppliers/fastact_gallery/ODK/PD11.JPG', 'assets/suppliers/fastact_gallery/ODK/PD3.JPG', 'assets/suppliers/fastact_gallery/ODK/PD5.JPG', 'assets/suppliers/fastact_gallery/ODK/PD9.JPG'], 
    description: 'Operational Decontamination Kit. A versatile, mission-ready solution for neutralizing a wide array of chemical agents.' 
  },
  { 
    id: 'Police Responder Kit', 
    name: 'Police Responder Kit', 
    images: ['assets/suppliers/fastact_gallery/Police Responder Kit/Police Responder Kit.png'], 
    description: 'Tailored specifically for law enforcement. Compact and powerful decontamination tools for first-on-scene officers.' 
  },
  { 
    id: 'Powder Bottle Pack', 
    name: 'Powder Bottle Pack', 
    images: ['assets/suppliers/fastact_gallery/Powder Bottle Pack/Dieter - Powder Bottle Pack.mp4', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle Pack 1.png', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle Pack 2.png', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle.png'], 
    description: 'Portable bottles filled with FAST-ACT powder. Allows for precise application over liquid spills and contaminated surfaces.' 
  },
  { 
    id: 'Pressurized Cylinders (1kg, 2kg, 4kg, 400G)', 
    name: 'Pressurized Cylinders (1kg, 2kg, 4kg, 400G)', 
    images: ['assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/1KG 2KG 4KG Cylinders.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/1KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/2KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/400G Pressurised Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/4KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Car Decontamination - FA.MOV', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Dieter - Pressurized Cylinder.mp4', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/FD20.JPG', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/HM2.JPG', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_2303.jpg', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_6596.HEIC', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_6659.HEIC', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/MicrosoftTeams-image (48).png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Tent Decon - FA- Pressurized Cylinder'], 
    description: 'Pressurized delivery systems for FAST-ACT. Instantly knocks down vapor clouds and neutralizes chemical threats at a distance.' 
  },
  { 
    id: 'Scots Bag II', 
    name: 'Scots Bag II', 
    images: ['assets/suppliers/fastact_gallery/Scots Bag II/Image.jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[16].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[29].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[41].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[53].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[5].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[71].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[73].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[97].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/IMG_2060.HEIC', 'assets/suppliers/fastact_gallery/Scots Bag II/Scots Bag II.png'], 
    description: 'A ruggedized deployment bag carrying essential FAST-ACT gear. Designed for durability and quick access during emergencies.' 
  },
  { 
    id: 'SCOTS Kit', 
    name: 'SCOTS Kit', 
    images: ['assets/suppliers/fastact_gallery/SCOTS Kit/MicrosoftTeams-image (13).png', 'assets/suppliers/fastact_gallery/SCOTS Kit/SCOTS Kit.png'], 
    description: 'Standardized Chemical Operational Tactical Solution. A specialized kit for high-risk tactical deployments.' 
  },
  { 
    id: 'Shaker Bottle', 
    name: 'Shaker Bottle', 
    images: ['assets/suppliers/fastact_gallery/Shaker Bottle/FA_FNA_1.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/FA_FNA_2.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/FD4.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/HM12.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/HM7.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/MicrosoftTeams-image (22).png', 'assets/suppliers/fastact_gallery/Shaker Bottle/Shaker Bottle.png', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 1.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 2.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 3.jpg'], 
    description: 'Ergonomic shaker bottle for even distribution of FAST-ACT powder over contaminated areas.' 
  },
  { 
    id: 'Speeds Kit', 
    name: 'Speeds Kit', 
    images: ['assets/suppliers/fastact_gallery/Speeds Kit/1702384391638.jpeg', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (10).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (15).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (18).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (20).png', 'assets/suppliers/fastact_gallery/Speeds Kit/Speeds Kit bags.png', 'assets/suppliers/fastact_gallery/Speeds Kit/Speeds Kit Case.png'], 
    description: 'A lightweight, high-speed response kit. Provides critical decontamination capabilities without weighing down operators.' 
  },
  { 
    id: 'Wipe Bucket', 
    name: 'Wipe Bucket', 
    images: ['assets/suppliers/fastact_gallery/Wipe Bucket/FAST-ACT-Wipe-Bucket-Dispenser.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/FAST-ACT-Wipes-Liquid-Decon.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/oie_jS9XBnMM7ATu.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/Wipe Bucket.png'], 
    description: 'A high-capacity bucket of FAST-ACT wipes. Ensures a steady supply of decontamination wipes for large teams or facilities.' 
  },
];
