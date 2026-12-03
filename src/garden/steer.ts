export interface Vec3 {
  x: number
  y: number
  z: number
}

/**
 * Classic seek steering: nudges velocity toward the target by at most maxForce,
 * then clamps speed to maxSpeed. Returns a new velocity.
 */
export function steer(pos: Vec3, vel: Vec3, target: Vec3, maxSpeed: number, maxForce: number): Vec3 {
  const dx = target.x - pos.x
  const dy = target.y - pos.y
  const dz = target.z - pos.z
  const dist = Math.hypot(dx, dy, dz)
  if (dist < 1e-6) return vel

  // Desired velocity: full speed toward target.
  let sx = (dx / dist) * maxSpeed - vel.x
  let sy = (dy / dist) * maxSpeed - vel.y
  let sz = (dz / dist) * maxSpeed - vel.z
  const sl = Math.hypot(sx, sy, sz)
  if (sl > maxForce) {
    sx = (sx / sl) * maxForce
    sy = (sy / sl) * maxForce
    sz = (sz / sl) * maxForce
  }

  let nx = vel.x + sx
  let ny = vel.y + sy
  let nz = vel.z + sz
  const speed = Math.hypot(nx, ny, nz)
  if (speed > maxSpeed) {
    nx = (nx / speed) * maxSpeed
    ny = (ny / speed) * maxSpeed
    nz = (nz / speed) * maxSpeed
  }
  return { x: nx, y: ny, z: nz }
}
