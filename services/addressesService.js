import { Ok, Err } from "../result.js";
import { save } from "../repositories/addressesRepository.js";
import * as outagesRepository from "../repositories/outagesRepository.js";
import { toOutageDto } from "../dtos/outageDto.js";

export const saveAddresses = async (startAddress, endAddress) => {
  if (!startAddress.trim() || !endAddress.trim()) {
    return Err({ status: 400, message: "Starting address and ending address are required and can not be empty."})
  }

  if (startAddress.length > 50 || endAddress.length > 50) {
    return Err({ status: 400, message: "Starting address and ending address may not exceed 50 characters, either it's too long or does not exist."})
  }

  const journey = { start: startAddress, end: endAddress};

  await save(journey)

  const outages = [];
  const allOutages = await outagesRepository.getAll();

  for (const outage of allOutages) {
    const station = outage.station.toLowerCase();
    if (startAddress.toLowerCase().includes(station) || endAddress.toLowerCase().includes(station)) {
      outages.push(toOutageDto(outage));
    }
  }

  return Ok({ start: startAddress, end: endAddress, outages: outages })
}
