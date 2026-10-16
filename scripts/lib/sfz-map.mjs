export function parseSfzRegions(text) {
  return text.split(/<region>/i).slice(1).map((block) => {
    const fields = Object.fromEntries([...block.matchAll(/^([a-zA-Z0-9_]+)=(.+)$/gm)].map((match) => [match[1], match[2].trim()]));
    return {
      sample: fields.sample,
      rootMidi: Number(fields.pitch_keycenter),
      minimumMidi: Number(fields.lokey),
      maximumMidi: Number(fields.hikey),
      minimumVelocity: Number(fields.lovel ?? 1),
      maximumVelocity: Number(fields.hivel ?? 127),
      sequencePosition: Number(fields.seq_position ?? 1),
    };
  }).filter((region) => region.sample);
}
