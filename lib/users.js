// Companies that use Omnigent and gave permission to appear, with their logo,
// on omnigent.ai. Each tile shows the name; an entry whose logo file has not
// been added yet shows the name alone.
//
// `logoBasis` records where a logo file came from, as in lib/integrations.js:
//   - "official": the owner's own published file, unmodified apart from sizing
//   - "icon-set": no official file was reachable, so the mark comes from
//                 Simple Icons (CC0), set in the brand's color
export const users = [
  {
    name: "Datadog",
    logo: "/logos/users/datadog.svg",
    logoBasis: "icon-set",
  },
  { name: "TruGreen" },
  {
    name: "VaultSpeed",
    logo: "/logos/users/vaultspeed.png",
    // The GitHub organization avatar for VaultSpeed, whose profile links
    // vaultspeed.com.
    logoBasis: "official",
  },
  { name: "TensorScale" },
];
