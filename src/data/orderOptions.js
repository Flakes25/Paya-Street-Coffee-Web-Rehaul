export const orderOptions = [
  {
    id: "pickup",
    title: "Pickup",
    description: "Order ahead, then grab your drinks from the branch counter.",
    actionLabel: "Choose a branch",
    actionPath: "/branches",
    isExternal: false,
  },
  {
    id: "delivery-foodpanda",
    title: "Delivery via foodpanda",
    description: "Get your Paya fix delivered through the foodpanda app.",
    actionLabel: "Open foodpanda",
    actionPath: "https://www.foodpanda.ph/",
    isExternal: true,
  },
  {
    id: "delivery-grab",
    title: "Delivery via GrabFood",
    description: "Prefer Grab? Order from your nearest branch on GrabFood.",
    actionLabel: "Open GrabFood",
    actionPath: "https://food.grab.com/ph/en/",
    isExternal: true,
  },
];

export const orderSteps = [
  { id: "step-branch", title: "Pick your branch", description: "Choose the Paya nearest to you." },
  { id: "step-drinks", title: "Choose your drinks", description: "Browse the menu and decide on iced or hot." },
  { id: "step-enjoy", title: "Pick up or sit back", description: "Collect at the counter or wait for your rider." },
];