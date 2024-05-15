'use server'
import { cookies } from "next/headers"

export async function setCookie(name, value, maxAge = 12 * 30 * 24 * 60 * 60) {
  cookies.set(name, value, { maxAge })
}

export async function getCookie(name) {
  return cookies().get(name).value
}