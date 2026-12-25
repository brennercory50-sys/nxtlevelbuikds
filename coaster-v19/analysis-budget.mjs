import { readFileSync, openSync, writeFileSync, fsyncSync, closeSync, renameSync, unlinkSync } from 'node:fs';
import { isAbsolute, dirname } from 'node:path';
import { randomUUID } from 'node:crypto';

// Single process / single replica only. Reserve before any provider call.
// Atomic replacement and fsync prevent successful reservations from being lost on a normal restart.
export function reserveAnalysis(file, dailyCap, hourlyCap, now = new Date()) {
  if (typeof file !== 'string' || !isAbsolute(file) ||
      !Number.isSafeInteger(dailyCap) || dailyCap <= 0 ||
      !Number.isSafeInteger(hourlyCap) || hourlyCap <= 0) return false;
  let temp, fd, dirFd;
  try {
    const day = now.toISOString().slice(0,10), hour = now.toISOString().slice(0,13);
    let state;
    try { state = JSON.parse(readFileSync(file, 'utf8')); }
    catch (e) {
      if (e.code !== 'ENOENT') return false;
      state = { day, hour, daily: 0, hourly: 0 };
    }
    if (!state || typeof state.day !== 'string' || typeof state.hour !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(state.day) || !/^\d{4}-\d{2}-\d{2}T\d{2}$/.test(state.hour) ||
        !state.hour.startsWith(state.day) || state.day > day || state.hour > hour ||
        !Number.isSafeInteger(state.daily) || state.daily < 0 ||
        !Number.isSafeInteger(state.hourly) || state.hourly < 0 || state.hourly > state.daily) return false;
    const daily = state.day === day ? state.daily : 0;
    const hourly = state.hour === hour ? state.hourly : 0;
    if (daily >= dailyCap || hourly >= hourlyCap) return false;
    temp = file + '.' + randomUUID() + '.tmp';
    fd = openSync(temp, 'wx', 0o600);
    writeFileSync(fd, JSON.stringify({day,hour,daily:daily+1,hourly:hourly+1}));
    fsyncSync(fd); closeSync(fd); fd = undefined;
    renameSync(temp,file); temp = undefined;
    dirFd = openSync(dirname(file),'r'); fsyncSync(dirFd); closeSync(dirFd); dirFd = undefined;
    return true;
  } catch { return false; }
  finally {
    if (fd !== undefined) try { closeSync(fd); } catch {}
    if (dirFd !== undefined) try { closeSync(dirFd); } catch {}
    if (temp) try { unlinkSync(temp); } catch {}
  }
}
