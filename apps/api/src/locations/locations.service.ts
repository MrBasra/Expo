import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { Location } from "../common/entities/location.entity";

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Location)
    private locationsRepository: Repository<Location>
  ) {}

  async findAll(): Promise<Location[]> {
    return this.locationsRepository.find();
  }

  async findById(id: string): Promise<Location | null> {
    return this.locationsRepository.findOneBy({ id });
  }

  async create(locationData: Partial<Location>): Promise<Location> {
    const location = this.locationsRepository.create(locationData);
    return this.locationsRepository.save(location);
  }

  async update(id: string, updateData: Partial<Location>): Promise<Location | null> {
    await this.locationsRepository.update(id, updateData);
    return this.locationsRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    await this.locationsRepository.delete(id);
  }

  async findNearby(lat: number, lng: number, radiusInMeters: number): Promise<Location[]> {
    // Using PostGIS ST_DWithin to find locations within a radius
    const query = this.locationsRepository.createQueryBuilder("location").where(
      `ST_DWithin(
          location.coordinates, 
          ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, 
          :radius
        )`,
      { lat, lng, radius: radiusInMeters }
    );

    return query.getMany();
  }
}
