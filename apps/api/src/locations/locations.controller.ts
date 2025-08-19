import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import type { Location } from "../common/entities/location.entity";
import type { CreateLocationDto } from "./dto/create-location.dto";
import type { LocationsService } from "./locations.service";

@Controller("locations")
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Get()
  async findAll(): Promise<Location[]> {
    return this.locationsService.findAll();
  }

  @Get("nearby")
  async findNearby(
    @Query("lat") lat: number,
    @Query("lng") lng: number,
    @Query("radius") radius = 1000 // Default radius: 1km
  ): Promise<Location[]> {
    return this.locationsService.findNearby(lat, lng, radius);
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<Location | null> {
    return this.locationsService.findById(id);
  }

  @Post()
  async create(@Body() createLocationDto: CreateLocationDto): Promise<Location> {
    // Convert DTO to entity format with PostGIS point
    const locationData = {
      name: createLocationDto.name,
      description: createLocationDto.description,
      coordinates: () =>
        `ST_SetSRID(ST_MakePoint(${createLocationDto.longitude}, ${createLocationDto.latitude}), 4326)`,
    };
    return this.locationsService.create(locationData);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() locationData: Partial<Location>
  ): Promise<Location | null> {
    return this.locationsService.update(id, locationData);
  }

  @Delete(":id")
  async remove(@Param("id") id: string): Promise<void> {
    return this.locationsService.remove(id);
  }
}
