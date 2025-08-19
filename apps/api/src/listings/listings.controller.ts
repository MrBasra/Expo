import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { Listing } from "../common/entities/listing.entity";
import type { ListingsService } from "./listings.service";

@Controller("listings")
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get("public")
  @HttpCode(HttpStatus.OK)
  async getPublicListings() {
    const listings = await this.listingsService.getPublicListings();
    return {
      success: true,
      data: listings,
      total: listings.length,
      message: "Public listings retrieved successfully",
    };
  }

  @Get()
  async findAll(): Promise<any[]> {
    return this.listingsService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<any | null> {
    return this.listingsService.findById(id);
  }

  @Post()
  async create(@Body() createListingDto: any): Promise<any> {
    return this.listingsService.create(createListingDto);
  }
}
