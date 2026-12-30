/** A real Enigma I: rotors I, II and III, reflector B, all rings and starting letters at A, and no plugs. */
const ROTORS = [['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'Q'], ['AJDKSIRUXBLHWTMCQGZNPYFVOE', 'E'], ['BDFHJLCPRTXVZNYEIWGAKMUSQO', 'V']] as const;
const MIRROR = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
const at = (c: string) => c.charCodeAt(0) - 65;

export function encode(words: string) {
  const turn = [0, 0, 0];
  let out = '';
  for (const letter of words.toUpperCase().replace(/[^A-Z]/g, '')) {
    // The middle wheel also takes the left one along, as in the real machine
    if (turn[1] === at(ROTORS[1][1])) { turn[0] = (turn[0]! + 1) % 26; turn[1] = (turn[1]! + 1) % 26; }
    else if (turn[2] === at(ROTORS[2][1])) turn[1] = (turn[1]! + 1) % 26;
    turn[2] = (turn[2]! + 1) % 26;
    let c = at(letter);
    for (const i of [2, 1, 0]) c = (at(ROTORS[i]![0][(c + turn[i]!) % 26]!) - turn[i]! + 26) % 26;
    c = at(MIRROR[c]!);
    for (const i of [0, 1, 2]) c = (ROTORS[i]![0].indexOf(String.fromCharCode(65 + ((c + turn[i]!) % 26))) - turn[i]! + 26) % 26;
    out += String.fromCharCode(65 + c);
  }
  return { out, turn };
}
