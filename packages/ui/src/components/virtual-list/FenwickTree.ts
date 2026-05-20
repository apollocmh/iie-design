// FenwickTree.ts
export class FenwickTree {
  private ft: number[]
  private l: number
  private estimated: number

  constructor(length: number, estimatedValue: number) {
    this.l = length
    this.estimated = estimatedValue
    this.ft = new Array(length + 1).fill(0)
  }

  add(i: number, delta: number) {
    i += 1
    while (i <= this.l) {
      this.ft[i] += delta
      i += i & -i
    }
  }

  get(i: number) {
    return this.sum(i + 1) - this.sum(i)
  }

  sum(i?: number) {
    if (i === undefined) i = this.l
    if (i <= 0) return 0
    let sum = i * this.estimated
    let idx = i
    while (idx > 0) {
      sum += this.ft[idx]
      idx -= idx & -idx
    }
    return sum
  }

  getBound(target: number) {
    let lo = 0, hi = this.l
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2)
      if (this.sum(mid) > target) hi = mid
      else if (this.sum(mid) < target) {
        if (lo === mid) {
          if (this.sum(lo + 1) <= target) return lo + 1
          return lo
        }
        lo = mid
      } else return mid
    }
    return lo
  }
}
