package com.astronomy.app.repository;

import com.astronomy.app.model.AstronomicalObject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface AstronomicalObjectRepository extends JpaRepository<AstronomicalObject,Long>{}