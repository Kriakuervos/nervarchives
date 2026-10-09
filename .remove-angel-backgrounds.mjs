import sharp from "sharp"

const images = [
  ["shamshel.png", "shamshel-transparent.png"],
  ["matarael.png", "matarael-transparent.png"],
  ["bardiel.png", "bardiel-transparent.png"],
  ["zeruel-transparent-source.png", "zeruel-transparent.png"],
]

for (const [input, output] of images) {
  const { data, info } = await sharp(`public/angels/${input}`)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const width = info.width
  const height = info.height
  const mask = new Uint8Array(width * height)
  const queue = new Int32Array(width * height)
  let head = 0
  let tail = 0

  function isBackground(index) {
    const offset = index * 3
    const red = data[offset]
    const green = data[offset + 1]
    const blue = data[offset + 2]
    const minimum = Math.min(red, green, blue)
    const maximum = Math.max(red, green, blue)
    return minimum > 215 && maximum - minimum < 40
  }

  function matchesFlatWhite(index) {
    const offset = index * 3
    const red = data[offset]
    const green = data[offset + 1]
    const blue = data[offset + 2]
    const minimum = Math.min(red, green, blue)
    const maximum = Math.max(red, green, blue)
    return minimum > 235 && maximum - minimum < 12
  }

  function add(index) {
    if (!mask[index] && isBackground(index)) {
      mask[index] = 1
      queue[tail++] = index
    }
  }

  for (let x = 0; x < width; x++) {
    add(x)
    add((height - 1) * width + x)
  }
  for (let y = 0; y < height; y++) {
    add(y * width)
    add(y * width + width - 1)
  }

  while (head < tail) {
    const index = queue[head++]
    const x = index % width
    const y = Math.floor(index / width)
    if (x > 0) add(index - 1)
    if (x + 1 < width) add(index + 1)
    if (y > 0) add(index - width)
    if (y + 1 < height) add(index + width)
  }

  const rgba = Buffer.alloc(width * height * 4)
  for (let index = 0; index < width * height; index++) {
    const source = index * 3
    const target = index * 4
    rgba[target] = data[source]
    rgba[target + 1] = data[source + 1]
    rgba[target + 2] = data[source + 2]
    rgba[target + 3] = mask[index] || matchesFlatWhite(index) ? 0 : 255
  }

  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(`public/angels/${output}`)
  console.log(`${input}: removed ${tail} background pixels -> ${output}`)
}
