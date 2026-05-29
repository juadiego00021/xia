package com.mx.xia.repository;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.mx.xia.entity.LuSubUnidadEntity;


@Repository
@Transactional
public interface SubUnidadRepository extends JpaRepository<LuSubUnidadEntity, Integer>{

}
