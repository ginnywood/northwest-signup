// Filing options per state. Only Washington's values were captured from the live flow
// (Standard 10 business days $200, Expedited 3 business days $300). Every other state
// reuses those numbers as PLACEHOLDERS until you plug in real fee data.
export type FilingOption = { id: "standard" | "expedited"; label: string; processing: string; fee: number }
export type USState = { code: string; name: string; options: FilingOption[] }

const placeholder: FilingOption[] = [
  { id: "standard", label: "Standard", processing: "10 business days", fee: 200 },
  { id: "expedited", label: "Fast", processing: "3 business days", fee: 300 },
]

const names: [string, string][] = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],
  ["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],
  ["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],
  ["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],
  ["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],
  ["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],
  ["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],
  ["OR","Oregon"],["PA","Pennsylvania"],["PR","Puerto Rico"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],
  ["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],
  ["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],
]

export const STATES: USState[] = names.map(([code, name]) => ({ code, name, options: placeholder }))
export const getState = (code?: string) => STATES.find((s) => s.code === code)
