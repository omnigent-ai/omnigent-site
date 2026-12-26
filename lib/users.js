// Companies that use Omnigent and gave permission to appear, with their logo,
// on omnigent.ai. Each tile shows the logo and the name.
//
// `logoBasis` records where a logo file came from, as in lib/integrations.js:
//   - "official": the owner's own published file, unmodified apart from sizing
//   - "customer-story": the file Databricks publishes on the company's
//                 customer story at databricks.com/customers
//   - "supplied": a file the Omnigent team supplied directly
//   - "icon-set": no official file was reachable, so the mark comes from
//                 Simple Icons (CC0), set in the brand's color
export const users = [
  {
    name: "Datadog",
    logo: "/logos/users/datadog.svg",
    logoBasis: "icon-set",
  },
  {
    name: "TruGreen",
    logo: "/logos/users/trugreen.svg",
    logoBasis: "customer-story",
    // The file is a wordmark that already spells the name.
    wordmark: true,
  },
  {
    name: "VaultSpeed",
    logo: "/logos/users/vaultspeed.png",
    // The GitHub organization avatar for VaultSpeed, whose profile links
    // vaultspeed.com.
    logoBasis: "official",
  },
  {
    name: "TensorScale",
    logo: "/logos/users/tensorscale.png",
    logoBasis: "supplied",
  },
];
