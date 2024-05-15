'use server'
import nextBase64 from "next-base64"

export async function encrypt(value) {
  return nextBase64.encode(value)
}

export async function decrypt(value) {
  return nextBase64.decode(value)
}