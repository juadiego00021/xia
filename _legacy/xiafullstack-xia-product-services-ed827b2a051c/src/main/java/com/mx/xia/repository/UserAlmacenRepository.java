package com.mx.xia.repository;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.mx.xia.entity.AlmCargaStock;
import com.mx.xia.entity.UserAlmacen;

@Repository
@Transactional
public interface UserAlmacenRepository extends JpaRepository<UserAlmacen, Integer>{
	
	@Query("FROM UserAlmacen A WHERE idUser = :idUser order by A.idAlmacen DESC")
	List<UserAlmacen> getUserAlmacen(@Param("idUser") int idUser);

}
