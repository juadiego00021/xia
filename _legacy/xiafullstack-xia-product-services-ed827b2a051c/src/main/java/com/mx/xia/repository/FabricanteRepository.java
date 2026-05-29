package com.mx.xia.repository;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.mx.xia.entity.LuFabricanteEntity;

@Repository
@Transactional
public interface FabricanteRepository extends JpaRepository<LuFabricanteEntity, Integer>{
	

}
