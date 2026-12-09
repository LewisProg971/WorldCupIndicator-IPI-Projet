package com.example.worldcupindicator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;




@SpringBootApplication
public class WorldCupIndicatorApplication extends SpringBootServletInitializer {
  @Override
  protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
    return builder.sources(WorldCupIndicatorApplication.class);
  }
  public static void main(String[] args) {
    SpringApplication.run(WorldCupIndicatorApplication.class, args);
  }
}
