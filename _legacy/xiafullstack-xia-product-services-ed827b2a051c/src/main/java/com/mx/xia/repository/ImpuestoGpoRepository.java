package com.mx.xia.repository;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.xia.entity.ImpuestoGpo;
import com.mx.xia.entity.ImpuestoGpoRel;

@Repository
@Transactional
public interface ImpuestoGpoRepository extends JpaRepository<ImpuestoGpo, Integer>{

}
