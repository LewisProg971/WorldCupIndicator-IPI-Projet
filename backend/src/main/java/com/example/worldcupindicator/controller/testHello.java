package com.example.worldcupindicator.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
public class testHello {

  @GetMapping("/test")
  public String getMatchs() {
    return "test fonctionnelle";
  }

}
