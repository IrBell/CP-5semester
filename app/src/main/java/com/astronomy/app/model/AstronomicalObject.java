package com.astronomy.app.model;

import jakarta.persistence.*;

@Entity
@Table(name="astronomical_objects")
public class AstronomicalObject {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String type;
    private String description;
    @Column(name="image_url")
    private String imageURL;

    public  AstronomicalObject(){}
    public AstronomicalObject(String name,String type,String description,String imageURL){
        this.name=name;
        this.type=type;
        this.description=description;
        this.imageURL=imageURL;
    }
    public Long getId(){return this.id;}
    public void setId(Long id){this.id=id;}

    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }
    public void setType(String type) {
        this.type = type;
    }

    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageURL() {
        return imageURL;
    }
    public void setiImageURL(String imageURL) {
        this.imageURL = imageURL;
    }
}