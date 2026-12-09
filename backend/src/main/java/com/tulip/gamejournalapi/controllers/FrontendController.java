package com.tulip.gamejournalapi.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendController {

   @GetMapping({"/games", "/games/{gameId}"})
   public String gameJournal() {
      return "forward:/index.html";
   }
}
