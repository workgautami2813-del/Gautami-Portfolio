// All portfolio text lives here. Edit this file to update the site.

export const profile = {
  name: "Gautami Kharwar",
  title: "Senior Product Designer",
  location: "Surat, India",
  email: "work.gautami2813@gmail.com",
  phone: "+91 74879 67832",
  linkedin: "https://www.linkedin.com/in/gautamikharwar/",
  moreWork: "https://bento.me/gautamiuiux",
  availability: "Open to Senior Product Designer roles · remote, hybrid or on-site",
  quote:
    "AI can generate a screen in seconds. Deciding what the product should actually do is still a designer's job, and that's the part I love.",
};

export const highlights = [
  { value: "8+", label: "years designing web and mobile products" },
  { value: "60+", label: "e-commerce stores designed end to end" },
  { value: "10+", label: "hotels onboarded in Apycue's first year" },
  { value: "40–50%", label: "less design time with my AI workflow" },
];

export const projects = [
  {
    slug: "apycue",
    color: "apycue",
    wide: true,
    art: "agent",
    cardImage: { src: "/screens/Inbox%20v3A%20%E2%80%93%20Monochrome.png", alt: "Apycue Inbox where the AI agent answers a guest's room question on WhatsApp" },
    period: "2025 – now",
    tags: "AI · SaaS · Hospitality",
    cardTitle: "Apycue: an AI agent platform for hotels",
    cardText:
      "I designed the whole product on my own, from the first idea to every screen.",
    chips: ["Apycue", "Aug 2025 – now"],
    title: "Designing Apycue, an AI agent for hotels, as the only designer",
    intro:
      "Many hotels give a big part of every booking to online travel sites. Apycue helps them get more guests to book direct. It gives a hotel its own website, marketing, and an AI agent that talks to guests.",
    facts: [
      ["Role", "Only product designer"],
      ["Scope", "The whole product, from zero"],
      ["Team", "Founders and developers"],
      ["Tools", "Figma, Figma MCP, Claude"],
    ],
    impact: [
      ["10+", "hotels joined in the first year"],
      ["40–50%", "less design time for new features"],
      ["6+", "website templates for the builder"],
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Hotel staff are busy, and most of them are not technical. An AI agent that chats with guests only helps if the staff can see what it said, trust it, and jump in when they need to. So I had to make the agent's work easy to follow. Nobody should have to learn how AI works to use it.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I am the only designer on this product. I talk about new features with the founders and developers, plan how the product works, pick the colours and fonts, and design every screen. When a developer builds a screen, I check it against my design.",
        ],
      },
      {
        heading: "What I focused on",
        decisions: [
          ["Show what the agent did.", "Every chat shows who wrote each message. That way the team can trust the agent, and take over when they need to."],
          ["Set up the basics first.", "I made the look and a design system from scratch. Now new features are quick to design and they still match the rest."],
          ["Use AI to go faster, not to decide.", "I use Claude and the Figma MCP to find ideas and make first drafts of screens. I make the final choices myself."],
          ["Stay close to the build.", "I write notes for the developers and check the built screens. If something in the flow feels wrong, I tell them before release."],
        ],
      },
      {
        heading: "The Inbox",
        paragraphs: [
          "The Inbox is the screen hotel staff use the most. Messages from WhatsApp, the hotel website and phone calls all come into one list. The AI agent answers most of them. Staff only step in when a guest needs a real person. So the screen has to show quickly who needs help, and give that person what they need to reply.",
        ],
        decisions: [
          ["Group chats by who needs to act.", "The list has Needs you, With your team, and Handled by agent. Staff start at the top with Needs you."],
          ["Make taking over easy.", "One button, Take over, pauses the agent. When the work is done, Hand over to agent gives the chat back."],
          ["Always show who is replying.", "The top of the chat says Agent is Answering or Handled by your team. Each message is marked as the guest, the AI agent, or a team member by name. When Priya takes over, a small note in the chat says so."],
          ["Keep the guest's details close.", "The right side shows a short AI summary, the contact details and the team notes. Staff don't have to scroll up and read the whole chat to know what is going on."],
          ["Make hot leads easy to find.", "One tab shows only the guests who are most likely to book. For example, a wedding group of 30, or a guest who already said yes to the price."],
        ],
      },
      {
        gallery: [
          {
            src: "/screens/Inbox%20v3A%20%E2%80%93%20Monochrome.png",
            title: "The agent is answering",
            caption: "The agent gave Abhishek a price and said it would check the rooms. Two days later he is still waiting, so he shows up under Needs you. The reply box tells staff to take over.",
            alt: "Apycue Inbox with the AI agent answering a guest who wants 2 deluxe rooms for 12 to 14 December",
          },
          {
            src: "/screens/inbox-team.webp",
            title: "A team member takes over",
            caption: "Priya from the front desk takes over. A small note in the chat shows when she joined, and her messages carry her name. Abhishek moves to With your team. She tells him the rooms are free, he asks her to hold them, and the summary updates.",
            alt: "Apycue Inbox after a staff member took over the conversation from the AI agent",
          },
          {
            src: "/screens/Inbox%20v3A%20%E2%80%93%20Hot%20leads.png",
            title: "Hot leads",
            caption: "The Hot leads tab shows only the three guests most likely to book, so staff can look at them first. Abhishek is still waiting, so the Take over button is right there.",
            alt: "Apycue Inbox filtered to show three hot leads, with a Take over button",
          },
        ],
      },
      {
        heading: "Setting up the agent",
        paragraphs: [
          "Before the agent can talk to guests, a hotel has to set it up. I wanted this to take a few minutes, with no help from us. So I split it into small steps and kept every screen short.",
        ],
        decisions: [
          ["One step at a time.", "The list on the left has four steps: Setup, Details to collect, Notifications and Install. A small card at the top shows how much is done."],
          ["Say what the agent will ask.", "The hotel picks the details to collect, like name, dates and guests. Phone number and email are always asked, so the team can always reply."],
          ["See the result while you edit.", "A live preview of the chat sits on the right. When the hotel changes the colour or the greeting, the preview changes too."],
          ["Make WhatsApp feel easy.", "WhatsApp setup was the hardest part, because it needs a Facebook account. I turned it into a short list of what the hotel needs, then one Connect button that guides them through the rest."],
        ],
      },
      {
        gallery: [
          {
            src: "/screens/config-setup.webp",
            title: "Setup",
            caption: "Name, photo, greeting and the look of the chat, all on one screen. The preview on the right updates as the hotel types.",
            alt: "Apycue agent setup screen with name, photo, greeting and a live chat preview",
          },
          {
            src: "/screens/config-details.webp",
            title: "Details to collect",
            caption: "The hotel ticks what the agent should ask. Phone and email are locked on, and a short note explains when a guest counts as a hot lead.",
            alt: "Apycue screen for choosing which guest details the agent collects",
          },
          {
            src: "/screens/config-notifications.webp",
            title: "Notifications",
            caption: "Two switches and a list of people. The hotel decides who hears about new inquiries.",
            alt: "Apycue notifications settings with two toggles and a list of team members",
          },
          {
            src: "/screens/config-install.webp",
            title: "Install",
            caption: "Copy the chat code, choose the websites it can run on, and try it in test mode before going live.",
            alt: "Apycue install screen with chat code, allowed websites and test mode",
          },
        ],
      },
      {
        heading: "Connecting WhatsApp",
        paragraphs: [
          "The first version had a lot of text and three tick boxes. The ticks could not check anything, so I took them out. Now the screen simply lists what the hotel needs, and the Connect button is ready from the start. The next two screens show what happens after the click.",
        ],
      },
      {
        gallery: [
          {
            src: "/screens/whatsapp-before.webp",
            title: "What you need",
            caption: "Three things to have ready: a phone number, a verified Meta business account and admin access on Facebook. One button starts it.",
            alt: "Apycue WhatsApp screen listing three things to have ready and a Connect WhatsApp button",
          },
          {
            src: "/screens/whatsapp-facebook.webp",
            title: "Finish on Facebook",
            caption: "A Facebook window opens. This page tells the hotel to keep it open, and the steps on the right show where they are.",
            alt: "Apycue WhatsApp screen waiting for the Facebook step to finish",
          },
          {
            src: "/screens/whatsapp-connected.webp",
            title: "Connected",
            caption: "WhatsApp is on. A short summary shows the number and that the agent replies to guests.",
            alt: "Apycue WhatsApp connected screen with a short summary",
          },
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "AI can make a screen in seconds. Deciding what the product should do is still my job. On Apycue, the hard part was deciding how much of the agent's work a hotel team needs to see.",
        ],
      },
    ],
  },
  {
    slug: "booking-engine",
    color: "booking",
    wide: true,
    art: "flow",
    cardImage: { src: "/screens/be-d-select-room.webp", alt: "Apycue booking engine on desktop, where a guest picks a room and a rate" },
    period: "2025 – now",
    tags: "Booking engine · Web and mobile",
    cardTitle: "Apycue booking engine: from search to confirmation",
    cardText:
      "The booking flow on a hotel's own website, designed for desktop and for phones.",
    chips: ["Apycue", "Aug 2025 – now"],
    title: "Designing the booking engine for hotel websites, on desktop and mobile",
    intro:
      "A guest who visits a hotel's website should be able to book in a few taps. The booking engine is where they pick dates, choose a room, add extras and get a confirmation. I designed the whole flow for desktop and for phones.",
    facts: [
      ["Role", "Only product designer"],
      ["Scope", "Booking flow, desktop and mobile"],
      ["Where", "Hotel websites"],
      ["Tools", "Figma"],
    ],
    impact: [
      ["2", "flows: desktop and mobile web"],
      ["4", "steps from the home page to the confirmation"],
      ["4", "popups: room details, coupons, language and currency"],
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Many guests open a hotel's website on their phone. If booking takes too many steps or feels confusing, they leave and book on a travel site, and the hotel pays a commission. The flow had to be short, clear and easy on a small screen.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I designed the whole flow on my own, for desktop and for phones. I planned the steps, designed every screen and popup, and linked them in a clickable prototype to test the flow before it was built.",
        ],
      },
      {
        heading: "What I focused on",
        decisions: [
          ["Few steps.", "Search, pick a room, add extras and details, then confirm. That is four steps from the home page."],
          ["Keep the search in view.", "On desktop the search bar stays on screen as the guest scrolls. On mobile, a sheet opens over the page, so changing dates or guests never needs a new page."],
          ["Always show the price.", "A summary on desktop and a total bar on mobile keep the price in view. A small timer shows how long the price is held."],
          ["Make offers easy to use.", "Coupons open in a popup. Each one is a ticket with a clear Apply button. When it is applied, it turns green and shows what the guest saves."],
          ["Plan for the no.", "If no rooms are free, the page says so and suggests nearby dates, so the guest does not have to start again."],
        ],
      },
      {
        heading: "Desktop",
        paragraphs: [
          "The guest starts on the home page, with a search bar over the hotel photo. From there, the search stays close, so they can change dates or guests without going back.",
        ],
      },
      {
        gallery: [
          {
            src: "/screens/be-d-home.webp",
            title: "Home page with search",
            caption: "Dates, guests and one Check Availability button sit over the hotel photo. That is all the guest needs to start.",
            alt: "Hotel home page with a search bar for dates and guests over the hero photo",
          },
          {
            src: "/screens/be-d-home-sticky.webp",
            title: "Search stays while scrolling",
            caption: "As the guest reads about rooms, a small bar keeps the dates and guests on screen, with a Check button.",
            alt: "Hotel home page scrolled to the room cards, with a small search bar fixed at the bottom",
          },
          {
            src: "/screens/be-d-select-room.webp",
            title: "Choose a room and a rate",
            caption: "Each room shows its photo, its size and its rates. The summary on the right keeps the price, the coupon and the timer in view.",
            alt: "Booking engine page listing rooms and rate plans, with a stay summary on the right",
          },
          {
            src: "/screens/be-d-popups.webp",
            title: "Room details and coupons",
            caption: "Both open in a popup on top of the page, so the guest never loses their place.",
            alt: "A room details popup next to a coupon popup showing coupon tickets",
          },
          {
            src: "/screens/be-d-language-currency.webp",
            title: "Language and currency",
            caption: "Two small popups in the header. The guest picks one and carries on.",
            alt: "Language and currency popups with a search box and a list",
          },
          {
            src: "/screens/be-d-addons.webp",
            title: "Add extras and guest details",
            caption: "The guest picks extras like airport transfer, fills in a short form and chooses to pay online or at the hotel.",
            alt: "Booking page with extras, a guest details form and a mode of payment choice",
          },
          {
            src: "/screens/be-d-confirm.webp",
            title: "Booking confirmed",
            caption: "A short summary and the booking ID. The guest can download the voucher or share it on WhatsApp or by email.",
            alt: "Booking confirmed page with a summary, the booking ID and a download voucher button",
          },
          {
            src: "/screens/be-d-no-rooms.webp",
            title: "When no rooms are free",
            caption: "A clear message, then nearby dates with the lowest price for each, so the guest can try another day.",
            alt: "No rooms available page with a row of nearby dates and prices",
          },
        ],
      },
      {
        heading: "Mobile",
        paragraphs: [
          "On a phone, the same flow uses bottom sheets and large buttons. The guest stays on the page they are on until it is time to book.",
        ],
      },
      {
        gallery: [
          {
            src: "/screens/be-m-dates.webp",
            title: "Pick dates and guests",
            caption: "Tap Book Your Stay and a sheet slides up. The guest picks dates, then rooms and guests. If there are children, the sheet asks for their ages.",
            alt: "Four mobile screens: the home page, a calendar sheet, dates selected, and the guests picker",
          },
          {
            src: "/screens/be-m-guests.webp",
            title: "Guests and children",
            caption: "The guest sets rooms, adults and children. Each child gets an age picker. After a few children the list scrolls, and the Check Availability button stays in view.",
            alt: "Four mobile screens showing the guests picker with 2, 3, 4 and 5 children",
          },
          {
            src: "/screens/be-m-rooms.webp",
            title: "Choose a room",
            caption: "Rooms sit in one list. The dates and guests stay at the top, and the total with a Book Now button stays at the bottom. Room details and photos open in sheets.",
            alt: "Four mobile screens: the room list, the search sheet, room details and room photos",
          },
          {
            src: "/screens/be-m-checkout.webp",
            title: "Complete the booking",
            caption: "The guest adds extras, applies a coupon and fills in their details. The last screen shows the booking ID and the total paid.",
            alt: "Four mobile screens: extras, coupons, an applied coupon and the booking confirmation",
          },
          {
            src: "/screens/be-m-extras.webp",
            title: "Payment and coupon code",
            caption: "The guest picks Pay Online or Pay at Hotel in a sheet. They can also type a coupon code, or pick one from the list, and the total stays at the bottom.",
            alt: "Three mobile screens: the mode of payment sheet, a coupon code entered, and extras with the total bar",
          },
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "A booking flow works when the guest never feels lost. That meant keeping the price, the dates and the next step in view on every screen, on a big screen and on a small one.",
        ],
      },
    ],
  },
  {
    slug: "hotel-templates",
    color: "hotel",
    art: "sites",
    cardImage: { src: "/screens/tpl-city-cover.webp", alt: "City Hotel website template, the home page on desktop" },
    period: "2025 – now",
    tags: "Website templates",
    cardTitle: "6+ hotel website templates",
    cardText:
      "Ready-made websites for hotels. We add the hotel's own content, and the site is ready.",
    chips: ["Apycue", "Website templates"],
    title: "Hotel website templates",
    intro:
      "Every hotel needs a website, but building one from zero takes a lot of time. I design ready-made templates that live inside Apycue. The team picks one that fits the hotel, replaces the content, and the website is ready. Two of them are shown here: City Hotel and Resort.",
    facts: [
      ["Role", "Only product designer"],
      ["Templates shown", "City Hotel and Resort"],
      ["Screens", "Desktop, tablet and mobile"],
      ["Used in", "Apycue's website builder"],
    ],
    impact: [
      ["6+", "templates designed and built"],
      ["21", "pages in the two templates shown here"],
      ["3", "screen sizes for every page"],
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A hotel website needs many pages, and most hotels need the same ones: rooms, facilities, a restaurant, a gallery and a way to get in touch. Building all of that from zero for every hotel takes a lot of time and money.",
        ],
      },
      {
        heading: "The idea",
        paragraphs: [
          "I design each template once, as a complete website that works for any hotel. The team replaces the name, photos, rooms and text with the hotel's own, and the site is ready. Nobody has to design a new website for every client.",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "Today the Apycue team picks the template and builds the site for each hotel client. We suggest a template by the type of hotel and what it needs, for example a city hotel or a resort. Later, hotels will also be able to make a site on their own with the same templates. For now we start with hotel clients we work with directly, so we can help them get it right.",
        ],
      },
      {
        heading: "The templates",
        paragraphs: ["Open a template to see all its pages on desktop, tablet and mobile."],
      },
      { templates: ["city-hotel-template", "resort-template"] },
      {
        heading: "There are more",
        paragraphs: [
          "Here I added two example website templates. I have designed many more, for different categories of hotels. They are live in the Apycue website builder, and with these templates we have already made 30+ websites for hotel clients.",
        ],
      },
    ],
  },
  {
    slug: "city-hotel-template",
    hidden: true,
    parent: "hotel-templates",
    color: "hotel",
    art: "sites",
    cardImage: { src: "/screens/tpl-city-cover.webp", alt: "City Hotel website template, the home page on desktop" },
    period: "2025 – now",
    tags: "Website template",
    cardTitle: "City Hotel website template",
    cardText:
      "A ready-made website for hotels in a city. We add the hotel's own content, and the site is ready.",
    chips: ["Apycue", "Website template"],
    title: "City Hotel: a ready-made hotel website template",
    intro:
      "Every hotel needs a website, but building one from zero takes a lot of time. I design ready-made templates that live inside Apycue. The team picks one that fits the hotel, replaces the content, and the website is ready. City Hotel is made for hotels in a city.",
    facts: [
      ["Role", "Only product designer"],
      ["Template", "City Hotel"],
      ["Pages", "11, on desktop, tablet and mobile"],
      ["Used in", "Apycue's website builder"],
    ],
    impact: [
      ["11", "pages in the template"],
      ["3", "screen sizes for every page"],
      ["1", "template for any city hotel"],
    ],
    sections: [
      {
        heading: "What I focused on",
        decisions: [
          ["Easy to change.", "Photos, text, room lists and colours are all made to be replaced. The layout stays the same, so a new site is quick to make."],
          ["The pages every hotel needs.", "Home, rooms, room details, facilities, dining, experiences, gallery, local attractions, blog and contact."],
          ["Booking is always close.", "A Book Now button sits in the header of every page, so a guest can start booking from anywhere."],
          ["Works on every screen.", "Each page is designed for desktop, tablet and mobile, so the site looks right on any device."],
          ["Matched to the hotel.", "Different hotels need different things, so there is more than one template. The team suggests the one that fits."],
        ],
      },
      {
        heading: "The 11 pages",
        paragraphs: [
          "City Hotel has rooms, a restaurant, local attractions, a blog and more. Each page is shown on desktop, tablet and mobile, from left to right.",
        ],
      },
      {
        gallery: [
          {
            src: "/screens/tpl-city-home.webp",
            title: "Home",
            caption: "The hotel photo comes first. Then why to book direct, rooms, amenities, a gallery, reviews, questions and a map.",
            alt: "The City Hotel home page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-accommodation.webp",
            title: "Accommodation",
            caption: "All room types in one place. Each room has its photo, amenities, price and a Book Now button.",
            alt: "The City Hotel accommodation page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-room-details.webp",
            title: "Room details",
            caption: "Photos of the room, who it is best for, the price and a full description.",
            alt: "The City Hotel room details page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-facilities.webp",
            title: "Facilities",
            caption: "What the hotel offers, shown with photos.",
            alt: "The City Hotel facilities page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-dining.webp",
            title: "Dining",
            caption: "The hotel's restaurants, each with a photo and a short description.",
            alt: "The City Hotel dining page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-contact.webp",
            title: "Contact",
            caption: "A simple form and the hotel's contact details, so a guest can get in touch.",
            alt: "The City Hotel contact page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-attractions.webp",
            title: "Local attractions",
            caption: "Places near the hotel, with the distance to each and a button to get directions.",
            alt: "The City Hotel local attractions page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-blog.webp",
            title: "Blog",
            caption: "Stories from the city: a featured story and a list of the latest posts.",
            alt: "The City Hotel blog page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-blog-article.webp",
            title: "Blog article",
            caption: "A single story, with the author, the date and photos.",
            alt: "The City Hotel blog article page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-gallery.webp",
            title: "Gallery",
            caption: "Photos of the hotel in groups, such as rooms and dining.",
            alt: "The City Hotel gallery page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-city-experiences.webp",
            title: "Experiences",
            caption: "Things for guests to do, like a food walk or a sunset sail.",
            alt: "The City Hotel experiences page on desktop, tablet and mobile",
          },
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "A good template is not only a nice design. It has to be easy to change, so that making a new hotel website is quick.",
        ],
      },
    ],
  },
  {
    slug: "resort-template",
    hidden: true,
    parent: "hotel-templates",
    color: "resort",
    art: "sites",
    cardImage: { src: "/screens/tpl-resort-cover.webp", alt: "Resort website template, the home page on desktop, tablet and mobile" },
    period: "2025 – now",
    tags: "Website template",
    cardTitle: "Resort website template",
    cardText:
      "A ready-made website for resorts in quiet, natural places. Big photos, a calm green look, and easy to change.",
    chips: ["Apycue", "Website template"],
    title: "Resort: a ready-made website template for nature stays",
    intro:
      "Some hotels sell a place, not just a room: a lake, a beach, the hills. The Resort template is made for them. It uses big photos and a calm green look, so guests can see the place before they arrive. Like every Apycue template, the team replaces the content and the site is ready.",
    facts: [
      ["Role", "Only product designer"],
      ["Template", "Resort"],
      ["Pages", "10, on desktop, tablet and mobile"],
      ["Used in", "Apycue's website builder"],
    ],
    impact: [
      ["10", "pages in the template"],
      ["3", "screen sizes for every page"],
      ["1", "template for any resort"],
    ],
    sections: [
      {
        heading: "Who it is for",
        paragraphs: [
          "Resorts, lake stays, beach hotels and hill retreats. For these hotels the surroundings matter as much as the rooms, so the template gives photos a lot of space and puts experiences and local attractions up front.",
        ],
      },
      {
        heading: "What I focused on",
        decisions: [
          ["Photos first.", "A big photo of the place opens the home page, and every page gives images room to breathe."],
          ["A calm look.", "Soft green and plenty of white space, so the site feels as quiet as the stay."],
          ["Experiences and the surroundings.", "Guests can see what to do during the stay and what is near the resort."],
          ["Booking is always close.", "A Book Now button sits in the header of every page."],
          ["Works on every screen.", "Each page is designed for desktop, tablet and mobile."],
        ],
      },
      {
        heading: "The 10 pages",
        paragraphs: [
          "Each page is shown on desktop, tablet and mobile, from left to right.",
        ],
      },
      {
        gallery: [
          {
            src: "/screens/tpl-resort-home.webp",
            title: "Home",
            caption: "A big photo of the resort comes first. Then why to book direct, rooms and suites, what the stay includes, a gallery, reviews, questions and a map.",
            alt: "The Resort home page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-rooms.webp",
            title: "Rooms",
            caption: "Every room type in a clean list. Each one has a photo, its amenities, the price and a Book Now button.",
            alt: "The Resort rooms page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-room-details.webp",
            title: "Room details",
            caption: "Photos of one room, what it offers, the price per night and a full description.",
            alt: "The Resort room details page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-facilities.webp",
            title: "Facilities",
            caption: "What the resort offers, such as the pool and the spa, shown with photos.",
            alt: "The Resort facilities page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-dining.webp",
            title: "Dining",
            caption: "The resort's restaurant, with a photo and a short story about the food.",
            alt: "The Resort dining page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-contact.webp",
            title: "Contact",
            caption: "A simple form and the resort's contact details, with a map to help guests find it.",
            alt: "The Resort contact page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-attractions.webp",
            title: "Local attractions",
            caption: "Places to visit near the resort, with the distance to each one.",
            alt: "The Resort local attractions page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-experiences.webp",
            title: "Experiences",
            caption: "Things guests can do during the stay, from a quiet boat ride to a local walk.",
            alt: "The Resort experiences page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-blog.webp",
            title: "Blog",
            caption: "Stories from the resort: a featured story and a list of the latest posts.",
            alt: "The Resort blog page on desktop, tablet and mobile",
          },
          {
            src: "/screens/tpl-resort-gallery.webp",
            title: "Gallery",
            caption: "Photos of the resort in groups, so guests can see the place before they come.",
            alt: "The Resort gallery page on desktop, tablet and mobile",
          },
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Different hotels need different templates. A resort sells a feeling, so photos and a calm design matter more than lots of text.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce",
    color: "shop",
    art: "flow",
    period: "2020 – 2025",
    tags: "E-commerce · Design systems",
    cardTitle: "60+ online stores, home page to checkout",
    cardText:
      "The full shopping journey for B2C brands at Aureate Labs and Ayu Developers, plus the design systems behind them.",
    chips: ["Aureate Labs · Ayu Developers", "2020 – 2025"],
    title: "60+ online stores, from home page to checkout",
    intro:
      "Five years of designing B2C e-commerce: the full shopping journey, the design systems that kept it consistent, and later leading junior designers on it.",
    facts: [
      ["Role", "Senior UI/UX Designer"],
      ["Scope", "Full shopping journey"],
      ["Team", "Developers, PMs, junior designers"],
      ["Tools", "Figma, Adobe XD"],
    ],
    impact: [
      ["30+", "stores designed end to end at Aureate Labs"],
      ["35+", "web and mobile projects led at Ayu Developers"],
      ["1", "design system per project, set before the inner pages"],
    ],
    sections: [
      {
        heading: "What I did",
        paragraphs: [
          "At Aureate Labs I designed stores end to end: home page, product pages, cart and checkout. I ran usability testing and changed designs based on what we learned.",
          "At Ayu Developers I moved into a senior role. I designed each project's home page and set its design system, colours and typography. Junior designers then built the inner pages on that system, and I reviewed their work and helped them improve it.",
        ],
      },
      {
        heading: "Key decisions",
        decisions: [
          ["Design system first.", "Setting colours, type and components before the inner pages kept 35+ projects consistent and made junior designers faster."],
          ["Checkout gets the most care.", "It is the step where a store wins or loses the sale, so it got the most testing and iteration."],
          ["Review, don't redo.", "Giving junior designers specific feedback raised quality across the team instead of creating a bottleneck."],
        ],
      },
      {
        shot: ["Add one store's journey here", "Home page, product page, cart and checkout for one brand you can show."],
      },
    ],
  },
];

export const experience = [
  { when: "Aug 2025 – Present", role: "Product Designer", current: true, company: "Apycue", text: "Sole designer for an AI-agent platform for hotels. Product flow, website templates, design system and design QA." },
  { when: "Aug 2023 – Aug 2025", role: "Senior UI/UX Designer", company: "Ayu Developers", text: "35+ web and mobile projects, mostly e-commerce. Owned home pages and design systems, guided junior designers." },
  { when: "Aug 2020 – Aug 2023", role: "Senior UI/UX Designer", company: "Aureate Labs", text: "30+ e-commerce stores end to end, from home page to checkout. Design systems and usability testing." },
  { when: "Aug 2018 – Aug 2020", role: "UI/UX Designer, 2D Games & Web", company: "3WP Infosystem", text: "Game UI, 2D assets and interaction flows for casual games; UI for internal web tools." },
  { when: "Jan 2018 – Aug 2018", role: "UI/UX Designer", company: "Aspirebit Technolab", text: "App flows and screens for client mobile apps, plus 2D game flows and in-app graphics." },
];

export const skills = {
  "What I do": [
    ["Research and strategy", ["Product discovery", "User research", "Personas and journey mapping", "Usability testing"]],
    ["Experience design", ["Information architecture", "User flows", "Wireframes and prototypes", "Interaction design"]],
    ["Visual design and systems", ["UI and visual design", "Design systems", "Responsive web and mobile", "Accessibility"]],
    ["Delivery and leadership", ["Developer handoff and design QA", "Stakeholder management", "Mentoring designers", "AI-assisted design"]],
  ],
  Tools: ["Figma", "FigJam", "Figma MCP", "Claude", "Claude Code", "Hotjar"],
  Education: ["B.E. Computer Engineering, Gujarat Technological University", "Google UX Design Foundations"],
};
