package com.astronomy.app.controller;

import com.astronomy.app.model.AstronomicalObject;
import com.astronomy.app.repository.AstronomicalObjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/objects")
//@CrossOrigin(origins="*")
public class AstronomicalObjectController {
    @Autowired
    private AstronomicalObjectRepository repository;
    @GetMapping
    public List<AstronomicalObject> getAllObjects(){
        System.out.println("Getting all objects");
        return repository.findAll();
    }
    @PostMapping
    public ResponseEntity<AstronomicalObject> creteObject(@RequestBody AstronomicalObject object) {

        System.out.println("Adding new object "+object.getName());
        AstronomicalObject savedObject = repository.save(object);
        return new ResponseEntity<>(savedObject, HttpStatus.CREATED);
    }
    @PutMapping("/{id}")
    public ResponseEntity<AstronomicalObject> updateObject(
            @PathVariable Long id,
            @RequestBody AstronomicalObject objectDetails
    ){
        System.out.println("Updating object "+id.toString());
        AstronomicalObject object=repository.findById(id)
                .orElseThrow(()->new RuntimeException("Object not found."));
        object.setName(objectDetails.getName());
        object.setDescription(objectDetails.getDescription());
        object.setType(objectDetails.getType());
        object.setiImageURL(object.getImageURL());

        AstronomicalObject savedObject=repository.save(object);
        return new ResponseEntity<>(savedObject,HttpStatus.OK);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deleteObject(@PathVariable Long id){
        repository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

}