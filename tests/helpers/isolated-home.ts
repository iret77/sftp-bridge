import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after } from 'node:test'
import { installFakeSsh } from '../fake-ssh.ts'

/**
 * Import this first in every test file that connects over SSH. The ssh2 transport records unknown
 * hosts in ~/.ssh/known_hosts and asks `ssh -G` for the user's host key settings: HOME points at a
 * temp dir and a fake `ssh` without configuration comes first on PATH, so tests never read or write
 * the real ~/.ssh (node:test runs each test file in its own process).
 */
const home = await mkdtemp(join(tmpdir(), 'sftp-bridge-test-home-'))
process.env.HOME = home
const fakeSsh = await installFakeSsh()
Object.assign(process.env, fakeSsh.env)
after(async () => {
  await fakeSsh.cleanup()
  await rm(home, { recursive: true, force: true })
})
